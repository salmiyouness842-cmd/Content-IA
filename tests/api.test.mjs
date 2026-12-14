import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inflateRawSync } from "node:zlib";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildEditorialPrompt, createApplication, editorialDateReference, validateEditorialCard } from "../api.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));

async function listen(application) {
  application.listen(0, "127.0.0.1");
  await once(application, "listening");
  return `http://127.0.0.1:${application.address().port}`;
}

async function closeServer(application) {
  await new Promise((resolve, reject) => {
    application.close(error => error ? reject(error) : resolve());
  });
}

function apiClient(base) {
  let cookie = "";
  let csrf = "";
  async function request(path, { method = "GET", body, headers = {}, noSession = false } = {}) {
    const requestHeaders = { ...headers };
    if (cookie && !noSession) requestHeaders.Cookie = cookie;
    if (csrf && !noSession && !["GET", "HEAD"].includes(method)) requestHeaders["X-CSRF-Token"] = csrf;
    if (body && !Buffer.isBuffer(body) && !(body instanceof Blob)) {
      requestHeaders["Content-Type"] = "application/json";
      body = JSON.stringify(body);
    }

    const response = await fetch(new URL(path, base), { method, headers: requestHeaders, body });
    const setCookie = response.headers.get("set-cookie");
    if (setCookie) cookie = setCookie.split(";")[0];
    return response;
  }
  return {
    request,
    setCsrf(value) { csrf = value; },
    get cookie() { return cookie; }
  };
}

function zipEntry(buffer, name) {
  const nameOffset = buffer.indexOf(Buffer.from(name));
  assert.ok(nameOffset >= 30, `ZIP entry ${name} exists`);
  const headerOffset = nameOffset - 30;
  assert.equal(buffer.readUInt32LE(headerOffset), 0x04034b50);
  const compression = buffer.readUInt16LE(headerOffset + 8);
  const compressedSize = buffer.readUInt32LE(headerOffset + 18);
  const fileNameLength = buffer.readUInt16LE(headerOffset + 26);
  const extraLength = buffer.readUInt16LE(headerOffset + 28);
  const dataOffset = headerOffset + 30 + fileNameLength + extraLength;
  const compressed = buffer.subarray(dataOffset, dataOffset + compressedSize);
  return compression === 0 ? compressed : inflateRawSync(compressed);
}

function makeTestPost(submission) {
  const note = submission.note.replace(/[.!?]+\s*$/u, "");
  const authorSentence = submission.citeAuthor
    ? `Cette remontée est partagée par ${submission.authorName}, et cette mention figure uniquement parce que la case correspondante est cochée.`
    : "Cette publication reprend uniquement les faits transmis par l'équipe et ne nomme pas son auteur.";
  const content = [
    `La note du terrain rapporte « ${note} », et ces faits forment le point de départ de la publication.`,
    "Les informations disponibles sont reprises sans ajouter de chiffres, de cause ni de résultat qui ne seraient pas établis.",
    `Le contexte demeure celui des éléments communiqués à ${submission.location}, au sein de ${submission.entity}, sans extrapolation.`,
    authorSentence
  ].join(" ");
  return [
    `À ${submission.entity}, à ${submission.location}, ${editorialDateReference(submission.createdAt)}, les équipes signalent : ${note}.`,
    content,
    "Continuons à partager des informations vérifiées du terrain pour faire connaître les réalités de cette activité."
  ].join("\n\n");
}

test("Content Card JSON validation enforces the French schema and allowed formats", () => {
  const source = {
    entity: "Domaine Agadir", location: "Station Souss", note: "Début de récolte.",
    createdAt: new Date().toISOString(), authorName: "Test Terrain", citeAuthor: false
  };
  const validResult = {
    titre: "La récolte commence",
    analyse: "Les équipes préparent les premières caisses.",
    idee: "Présenter les premiers gestes de la récolte. Mettre en avant le travail des équipes.",
    format: "post simple",
    angle: "Le savoir-faire des équipes sur le terrain.",
    texte_post: makeTestPost(source),
    hashtags: ["#Récolte", "#Agriculture", "#SavoirFaire"]
  };
  const parsed = validateEditorialCard(JSON.stringify({
    ...validResult
  }), source);
  assert.equal(parsed.format, "Post simple");
  assert.deepEqual(parsed.hashtags, validResult.hashtags);
  assert.ok([...parsed.texte_post].length >= 600 && [...parsed.texte_post].length <= 1200);
  assert.throws(() => validateEditorialCard("```json\n{}\n```"), /JSON strict/);
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, titre: "x".repeat(121) }), source), /120 caractères/);
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, titre: "X" }), source), /5 et 120 caractères/);
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, titre: "Titre #sujet" }), source), /ni hashtag ni emoji/);
  const { titre: _title, ...missingTitle } = validResult;
  assert.throws(() => validateEditorialCard(JSON.stringify(missingTitle), source), /sept champs attendus/);
  const prompt = buildEditorialPrompt(source);
  assert.ok(prompt.includes("titre court et accrocheur du sujet (5 à 12 mots"));
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, idee: "Une seule phrase." }), source), /2 à 4 phrases/);
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, format: "Publication virale" }), source), /format doit être/);
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, texte_post: "Post incomplet." }), source), /600 et 1 200 caractères/);
  const sevenSentencePost = validResult.texte_post.replace(
    "Continuons à partager des informations vérifiées du terrain pour faire connaître les réalités de cette activité.",
    "Chaque remise d'information mérite d'être vérifiée. Continuons à partager des informations vérifiées du terrain pour faire connaître les réalités de cette activité."
  );
  assert.doesNotThrow(() => validateEditorialCard(JSON.stringify({ ...validResult, texte_post: sevenSentencePost }), source));
  const nineSentencePost = sevenSentencePost.replace(
    "Continuons à partager des informations vérifiées du terrain pour faire connaître les réalités de cette activité.",
    "Les équipes transmettent leurs observations. Les informations sont relues avec attention. Chaque détail reste utile. Continuons à partager des informations vérifiées du terrain pour faire connaître les réalités de cette activité."
  );
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, texte_post: nineSentencePost }), source), /accroche, 3 à 5 phrases de contenu et une conclusion/);
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, texte_post: validResult.texte_post.replaceAll("Domaine Agadir", "Domaine inconnu") }), source), /entité/);
  assert.throws(() => validateEditorialCard(JSON.stringify({ ...validResult, texte_post: validResult.texte_post.replaceAll("Station Souss", "Station inconnue") }), source), /localisation/);
  assert.throws(() => validateEditorialCard(JSON.stringify({
    ...validResult,
    texte_post: validResult.texte_post.replaceAll("Début de récolte", "La saison")
  }), source), /faits essentiels/);
  const citedSource = { ...source, citeAuthor: true };
  assert.doesNotThrow(() => validateEditorialCard(JSON.stringify({ ...validResult, texte_post: makeTestPost(citedSource) }), citedSource));
  assert.throws(() => validateEditorialCard(JSON.stringify(validResult), citedSource), /doit citer l'auteur/);
  assert.throws(() => validateEditorialCard(JSON.stringify({
    ...validResult, texte_post: validResult.texte_post.replace("l'équipe", "Test Terrain et l'équipe")
  }), source), /ne doit pas citer l'auteur/);
  const { texte_post: _postText, ...missingPost } = validResult;
  assert.throws(() => validateEditorialCard(JSON.stringify(missingPost), source), /sept champs attendus/);
});

test("note fact validation accepts inflections at the keyword threshold and requires exact numbers", () => {
  const source = {
    entity: "Domaine Agadir",
    location: "Station Souss",
    note: "Début de la récolte des clémentines ce matin, calibre excellent et fruits très sucrés. 40 ouvriers mobilisés sur la parcelle 12.",
    createdAt: new Date().toISOString(),
    authorName: "Test Terrain",
    citeAuthor: false
  };
  const paraphrasedNote = "Début de récolte, les fruits sont excellents. 40 personnes avancent sur la parcelle 12.";
  const result = {
    titre: "La récolte des clémentines",
    analyse: "Des fruits sont visibles.",
    idee: "Présenter la récolte des clémentines. Mettre en avant les équipes.",
    format: "Post simple",
    angle: "Le travail de récolte.",
    texte_post: makeTestPost({ ...source, note: paraphrasedNote }),
    hashtags: ["#Récolte", "#Agriculture", "#Clémentines"]
  };

  assert.doesNotThrow(() => validateEditorialCard(JSON.stringify(result), source));
  assert.throws(() => validateEditorialCard(JSON.stringify({
    ...result,
    texte_post: result.texte_post.replaceAll("40", "41")
  }), source), /faits essentiels/);
  assert.throws(() => validateEditorialCard(JSON.stringify({
    ...result,
    texte_post: result.texte_post.replaceAll("12", "13")
  }), source), /faits essentiels/);

  const prompt = buildEditorialPrompt(source);
  assert.ok(prompt.includes("reprends explicitement tous les chiffres à l'identique"));
});

test("wrapped source labels are excluded from AI prompts and fact validation", () => {
  const note = "Début de la récolte des clémentines ce matin. 25 cueilleurs mobilisés, fruits bien calibrés et belle coloration. Premier lot prêt pour la station de conditionnement.";
  const submission = {
    entity: "Domaine Berkane",
    location: "Station centrale",
    themeId: "recolte",
    themeLabelFr: "Récolte",
    note: `Mention me in the post : cochée\nField note : « ${note} »`,
    authorName: "Field team",
    citeAuthor: true,
    createdAt: new Date().toISOString()
  };
  const prompt = buildEditorialPrompt(submission);
  assert.ok(prompt.includes(JSON.stringify(note)));
  assert.ok(!prompt.includes("Mention me in the post"));
  assert.ok(!prompt.includes("Field note"));

  const noteAsPassedToPost = note.replace(/[.!?]+\s*/gu, ", ");
  const result = {
    titre: "Début de la récolte des clémentines",
    analyse: "La remontée montre le début de la récolte.",
    idee: "Présenter la récolte et la mobilisation des équipes. Valoriser les fruits préparés.",
    format: "Post + photo",
    angle: "Le travail des équipes au champ.",
    texte_post: makeTestPost({ ...submission, note: noteAsPassedToPost }),
    hashtags: ["#Récolte", "#Agriculture", "#SavoirFaire"]
  };
  assert.doesNotThrow(() => validateEditorialCard(JSON.stringify(result), submission));
  assert.throws(() => validateEditorialCard(JSON.stringify({
    ...result,
    texte_post: result.texte_post.replaceAll(noteAsPassedToPost, "Le volume de 25 unités est signalé, ")
  }), submission), /faits essentiels/);
});

for (const [themeId, themeLabelFr, expectedGuidance] of [
  ["recolte", "Récolte", "savoir-faire et le travail des équipes au champ"],
  ["export", "Export", "présence à l'international"],
  ["qualite", "Qualité", "sécurité alimentaire"],
  ["rh", "RH", "Ton chaleureux"],
  ["innovation", "Innovation", "progrès et modernisation"],
  ["autre", "Autre", "Angle : déduis le sujet"]
]) {
  test(`editorial prompt for ${themeLabelFr} includes submitted field data and theme guidance`, () => {
    const submission = {
      themeId, themeLabelFr, entity: "Domaine Agadir", location: "Station Souss",
      note: "Les équipes terminent le contrôle qualité.", authorName: "Amina El Idrissi",
      citeAuthor: false, createdAt: new Date().toISOString()
    };
    const prompt = buildEditorialPrompt(submission);
    assert.ok(prompt.includes(expectedGuidance));
    assert.ok(prompt.includes('"Domaine Agadir"'));
    assert.ok(prompt.includes('"Station Souss"'));
    assert.ok(prompt.includes('"Les équipes terminent le contrôle qualité."'));
    assert.ok(prompt.includes(editorialDateReference(submission.createdAt)));
    assert.ok(prompt.includes("La case « Me citer » n'est pas cochée"));
    assert.ok(!prompt.includes(submission.authorName), "an unchecked author is not sent to the model");
  });
}

test("editorial prompt includes the author's name only when citation is enabled", () => {
  const submission = {
    themeId: "recolte", themeLabelFr: "Récolte", entity: "Domaine Agadir", location: "Station Souss",
    note: "Début de récolte.", authorName: "Test Terrain", citeAuthor: true, createdAt: new Date().toISOString()
  };
  const prompt = buildEditorialPrompt(submission);
  assert.ok(prompt.includes('"Test Terrain"'));
  assert.ok(prompt.includes("L'auteur doit être cité avec son nom exact"));
});

test("local API enforces sessions and roles, resumes TUS uploads, and persists data", async () => {
  const dataDir = await mkdtemp(join(tmpdir(), "content-ia-api-"));
  const env = { NODE_ENV: "development", HOST: "127.0.0.1", AI_PROVIDER: "gemini" };
  let application = createApplication({ root, dataDir, env });
  let base = await listen(application);
  let client = apiClient(base);
  try {
    let response = await client.request("/api/cards");
    assert.equal(response.status, 401, "the cards endpoint rejects anonymous users");

    response = await client.request("/api/dev/session", { method: "POST", noSession: true, headers: { Origin: "http://example.invalid" }, body: { role: "Marketing" } });
    assert.equal(response.status, 403, "the development sign-in rejects cross-site requests");

    response = await client.request("/api/dev/session", { method: "POST", body: { role: "Terrain", fullName: "Test Terrain", email: "terrain@localhost.invalid", jobTitle: "Équipe terrain" } });
    assert.equal(response.status, 201);
    const session = await response.json();
    assert.equal(session.user.role, "Terrain");
    assert.ok(session.csrfToken);
    client.setCsrf(session.csrfToken);
    const secondTab = apiClient(base);
    const firstTabRefresh = await client.request("/api/session");
    const secondTabRefresh = await secondTab.request("/api/session", { headers: { Cookie: client.cookie } });
    assert.equal((await firstTabRefresh.json()).csrfToken, session.csrfToken);
    assert.equal((await secondTabRefresh.json()).csrfToken, session.csrfToken, "session refreshes in other tabs must not rotate the CSRF token");
    client.setCsrf("obsolete-token");
    response = await client.request("/api/remontees", { method: "POST", body: { media: [] } });
    assert.equal(response.status, 403, "invalid CSRF tokens remain rejected");
    assert.equal((await response.json()).error, "csrf_failed");
    client.setCsrf(session.csrfToken);
    response = await client.request("/api/remontees", { method: "POST", body: { media: [] } });
    assert.equal(response.status, 400, "a CSRF token from the first tab remains valid after another tab refreshes");

    response = await client.request("/api/session/profile", {
      method: "PUT",
      body: { fullName: "Nouveau nom", jobTitle: "Responsable terrain" }
    });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).user.fullName, "Nouveau nom");

    response = await client.request("/api/cards");
    assert.equal(response.status, 403, "terrain cannot read marketing cards");
    response = await client.request("/api/exports/posts");
    assert.equal(response.status, 403, "terrain cannot read the approved posts preview");
    response = await client.request("/api/remontees", { method: "POST", body: { authorName: "Test", jobTitle: "Terrain", media: [] } });
    assert.equal(response.status, 400, "a submission without media is rejected by the server");

    const [entity] = (await (await client.request("/api/entities")).json()).entities;
    const themes = (await (await client.request("/api/themes")).json()).themes;
    assert.deepEqual(themes.map(theme => theme.id), ["recolte", "export", "qualite", "rh", "innovation", "autre"]);
    const location = (await (await client.request(`/api/locations?entityId=${entity.id}`)).json()).locations[0];
    response = await client.request("/api/remontees", {
      method: "POST",
      body: { entityId: entity.id, locationId: location.id, themeId: "recolte", media: [{ name: "test.png", type: "image/png", size: 12 }] }
    });
    assert.equal(response.status, 400, "the field note is required");
    const submissionResponse = await client.request("/api/remontees", {
      method: "POST",
      body: {
        authorName: "Test Terrain", jobTitle: "Équipe terrain", entityId: entity.id,
        locationId: location.id, themeId: "recolte", note: "Début de récolte.",
        media: [{ name: "test.png", type: "image/png", size: 12 }]
      }
    });
    assert.equal(submissionResponse.status, 201);
    const { remontee } = await submissionResponse.json();
    assert.equal(remontee.authorName, "Nouveau nom", "submissions use the saved profile name");
    assert.equal(remontee.jobTitle, "Responsable terrain", "submissions use the saved profile job title");
    response = await client.request("/api/remontees");
    assert.equal(response.status, 200);
    assert.deepEqual((await response.json()).remontees.map(item => item.id), [remontee.id], "terrain sees only its own submissions");

    const metadata = [
      `filename ${Buffer.from("test.png").toString("base64")}`,
      `contentType ${Buffer.from("image/png").toString("base64")}`,
      `type ${Buffer.from("Photo").toString("base64")}`,
      `remonteeId ${Buffer.from(remontee.id).toString("base64")}`
    ].join(",");
    response = await client.request("/api/uploads", {
      method: "POST",
      headers: { "Tus-Resumable": "1.0.0", "Upload-Length": "12", "Upload-Metadata": metadata }
    });
    assert.equal(response.status, 201);
    const uploadLocation = response.headers.get("location");
    assert.ok(uploadLocation);

    response = await client.request(uploadLocation, { method: "HEAD", headers: { "Tus-Resumable": "1.0.0" } });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("upload-offset"), "0");

    const invalidChunk = Buffer.from([1, 2, 3]);
    response = await client.request(uploadLocation, {
      method: "PATCH",
      headers: { "Tus-Resumable": "1.0.0", "Upload-Offset": "1", "Content-Type": "application/offset+octet-stream" },
      body: invalidChunk
    });
    assert.equal(response.status, 409, "an incorrect offset cannot overwrite an upload");

    const image = await import("node:fs/promises").then(fs => fs.readFile(join(root, "icon-192.png")));
    response = await client.request(uploadLocation, {
      method: "PATCH",
      headers: { "Tus-Resumable": "1.0.0", "Upload-Offset": "0", "Content-Type": "application/offset+octet-stream" },
      body: image
    });
    assert.equal(response.status, 413, "a fragment larger than the announced file is rejected");

    response = await client.request(uploadLocation, {
      method: "PATCH",
      headers: { "Tus-Resumable": "1.0.0", "Upload-Offset": "0", "Content-Type": "application/offset+octet-stream" },
      body: image.subarray(0, 12)
    });
    assert.equal(response.status, 204);
    assert.equal(response.headers.get("upload-offset"), "12");
    await new Promise(resolve => setTimeout(resolve, 40));

    const upload = application.database.prepare("SELECT id FROM media WHERE remontee_id=?").get(remontee.id);
    response = await client.request(`/api/media/${upload.id}`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/png");
    assert.equal((await response.arrayBuffer()).byteLength, 12);
    response = await client.request(`/api/remontees/${remontee.id}/analyze`, { method: "POST", body: {} });
    assert.equal(response.status, 403, "terrain cannot request marketing analysis");

    response = await client.request(`/api/media/${upload.id}`);
    const cardId = "integration-test-card";
    const manualPostText = makeTestPost(remontee);
    application.database.prepare(`
      INSERT INTO cards(id,remontee_id,title,analysis,idea,format,angle,post_text,hashtags_json,theme_id,status,created_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?)
    `).run(cardId, remontee.id, "Début de récolte", "Analyse vérifiée", "Présenter la récolte.", "Post + photo",
      "Le travail de terrain.", manualPostText, JSON.stringify(["#Récolte", "#Agriculture", "#SavoirFaire"]), "recolte", "AValider", new Date().toISOString());

    response = await client.request("/api/dev/session/role", { method: "PUT", body: { role: "Marketing" } });
    assert.equal(response.status, 200);

    response = await client.request("/api/entities", { method: "POST", body: { name: "Domaine Test" } });
    assert.equal(response.status, 201);
    const testEntity = (await response.json()).entity;
    response = await client.request("/api/locations", {
      method: "POST", body: { entityId: testEntity.id, name: "Station Test", type: "Station" }
    });
    assert.equal(response.status, 201);
    response = await client.request("/api/users", {
      method: "POST",
      body: { fullName: "Marketing Test", email: "marketing.test@company.invalid", jobTitle: "Responsable marketing", role: "Marketing" }
    });
    assert.equal(response.status, 201);
    assert.equal((await response.json()).user.role, "Marketing");

    response = await client.request("/api/remontees");
    assert.equal(response.status, 200);
    const updates = (await response.json()).remontees;
    assert.ok(updates.some(item => item.id === remontee.id));

    response = await client.request("/api/cards/not-a-real-card");
    assert.equal(response.status, 404, "unknown card identifiers do not disclose data");
    response = await client.request(`/api/cards/${cardId}`);
    assert.equal(response.status, 200);
    response = await client.request("/api/cards");
    assert.equal(response.status, 200);
    assert.ok((await response.json()).cards.some(item => item.id === cardId));

    response = await client.request(`/api/cards/${cardId}/status`, { method: "PUT", body: { status: "Envoye" } });
    assert.equal(response.status, 409, "a card cannot be sent directly");
    response = await client.request(`/api/cards/${cardId}`, { method: "PATCH", body: { format: "Publication virale" } });
    assert.equal(response.status, 400, "manual card edits must use an allowed format");
    response = await client.request("/api/exports/posts");
    assert.equal(response.status, 200);
    assert.equal((await response.json()).posts.length, 0, "the preview excludes posts that have not been approved");
    response = await client.request(`/api/cards/${cardId}/status`, { method: "PUT", body: { status: "Valide" } });
    assert.equal(response.status, 200);
    response = await client.request("/api/exports/posts");
    assert.equal(response.status, 200);
    const previewPosts = (await response.json()).posts;
    assert.deepEqual(previewPosts, [{
      title: "Début de récolte", postText: manualPostText, themeId: "recolte", themeLabel: "Récolte",
      hashtags: ["#Récolte", "#Agriculture", "#SavoirFaire"]
    }]);
    response = await client.request("/api/exports/posts.xlsx");
    assert.equal(response.status, 200);
    const workbook = Buffer.from(await response.arrayBuffer());
    const worksheet = zipEntry(workbook, "xl/worksheets/sheet1.xml");
    const escapedPostText = manualPostText.replace(/[<>&"']/g, char => ({
      "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;"
    })[char]);
    assert.ok(worksheet.includes(Buffer.from("Thème")));
    assert.ok(worksheet.includes(Buffer.from("Titre du sujet")));
    assert.ok(worksheet.includes(Buffer.from("Texte du post")));
    assert.ok(worksheet.includes(Buffer.from("Hashtags")));
    assert.ok(worksheet.includes(Buffer.from(escapedPostText)));
    assert.ok((await readFile(join(dataDir, "private", "exports", "posts-generes.xlsx"))).equals(workbook));
    response = await client.request("/api/settings", { method: "PUT", body: { pilotStartDate: "2020-01-01" } });
    assert.equal(response.status, 200);
    response = await client.request("/api/kpis?since=pilot");
    assert.equal(response.status, 200);
    const kpis = await response.json();
    assert.ok(kpis.submissions >= 1);
    assert.equal(kpis.generatedCards, 3);
    application.database.prepare("UPDATE cards SET archived=1 WHERE id=?").run(cardId);
    response = await client.request("/api/exports/posts");
    assert.equal((await response.json()).posts.length, 1, "earlier analyzed posts remain in the preview after regeneration archives them");

    response = await client.request("/api/settings");
    const settings = await response.json();
    assert.equal(settings.settings.providers.gemini.configured, false);
    assert.equal(settings.settings.providers.claude.configured, false);
    assert.ok(!JSON.stringify(settings).includes("GEMINI_API_KEY"));
    response = await client.request("/api/settings", { method: "PUT", body: { aiProvider: "gemini", aiModel: "gemini-2.5-flash" } });
    assert.equal(response.status, 409, "a provider cannot be enabled without a server-side API key");

    response = await client.request(`/data/private/uploads/${upload.id}`);
    assert.equal(response.status, 404, "private originals are not statically exposed");

    await closeServer(application);
    application = createApplication({ root, dataDir, env });
    base = await listen(application);
    client = apiClient(base);
    response = await client.request("/api/dev/session", { method: "POST", body: { role: "Marketing" } });
    assert.equal(response.status, 201);
    client.setCsrf((await response.json()).csrfToken);
    response = await client.request("/api/cards");
    assert.ok((await response.json()).cards.some(item => item.id === "sample-card-1"), "database contents persist across server restarts");
  } finally {
    if (application.listening) await closeServer(application);
    await rm(dataDir, { recursive: true, force: true });
  }
});

test("completed photo uploads create a validated Content Card within one minute with one JSON retry", async () => {
  const dataDir = await mkdtemp(join(tmpdir(), "content-ia-gemini-"));
  const analysisImage = Buffer.from([0xff, 0xd8, 0xff, 0xd9]);
  let validResult;
  let providerCalls = 0;
  const env = {
    NODE_ENV: "development", HOST: "127.0.0.1", AI_PROVIDER: "gemini",
    GEMINI_API_KEY: "test-key-not-a-real-credential"
  };
  let application = createApplication({
    root, dataDir, env,
    providerFetch: async (url, options) => {
      providerCalls += 1;
      assert.match(url, /generativelanguage\.googleapis\.com/);
      if (providerCalls === 3) assert.match(url, /models\/gemini-3\.5-flash:/);
      assert.equal(options.headers["x-goog-api-key"], env.GEMINI_API_KEY);
      const request = JSON.parse(options.body);
      const inlineImage = request.contents[0].parts.find(part => part.inlineData)?.inlineData;
      const prompt = request.contents[0].parts.find(part => typeof part.text === "string")?.text || "";
      assert.ok(inlineImage, "the image is included in every AI attempt");
      assert.deepEqual(Buffer.from(inlineImage.data, "base64"), analysisImage, "the compressed analysis image is used instead of the original");
      assert.ok(prompt.includes('"Domaine Agadir"') && prompt.includes('"Station Souss"'));
      assert.ok(prompt.includes('"Test Terrain"'), "the cited author is included only by explicit field-team choice");
      assert.equal(request.generationConfig.maxOutputTokens, 2400);
      assert.deepEqual(request.generationConfig.responseSchema.required, ["titre", "analyse", "idee", "format", "angle", "texte_post", "hashtags"]);
      assert.deepEqual(Object.keys(request.generationConfig.responseSchema.properties), request.generationConfig.responseSchema.required);
      const { titre: _title, ...missingTitle } = validResult;
      const text = providerCalls === 1
        ? `Voici la réponse :\n${JSON.stringify(missingTitle)}\nFin de réponse.`
        : providerCalls === 2
          ? `Réponse incomplète : {"titre":`
          : `\`\`\`json\n${JSON.stringify(validResult)}\n\`\`\``;
      return new Response(JSON.stringify({
        candidates: [{ content: { parts: [
          { text: "Réflexion interne qui ne doit pas être interprétée comme le JSON final.", thought: true },
          { text }
        ] } }],
        usageMetadata: { promptTokenCount: 12, candidatesTokenCount: 18 }
      }), { status: 200, headers: { "Content-Type": "application/json" } });
    }
  });
  const base = await listen(application);
  const client = apiClient(base);
  try {
    let response = await client.request("/api/dev/session", {
      method: "POST",
      body: { role: "Terrain", fullName: "Test Terrain", email: "terrain-ai@localhost.invalid", jobTitle: "Équipe terrain" }
    });
    assert.equal(response.status, 201);
    client.setCsrf((await response.json()).csrfToken);
    const [entity] = (await (await client.request("/api/entities")).json()).entities;
    const [location] = (await (await client.request(`/api/locations?entityId=${entity.id}`)).json()).locations;
    const submissionResponse = await client.request("/api/remontees", {
      method: "POST",
      body: {
        authorName: "Nom falsifié", jobTitle: "Fonction falsifiée",
        entityId: entity.id, locationId: location.id, themeId: "recolte",
        note: "Début de récolte.", citeAuthor: true, gpsLatitude: 30.1, gpsLongitude: -9.2,
        media: [{ name: "source.jpg", type: "image/jpeg", size: 1024 }]
      }
    });
    assert.equal(submissionResponse.status, 201);
    const { remontee } = await submissionResponse.json();
    assert.equal(remontee.authorName, "Test Terrain", "the server uses the authenticated author identity");
    assert.equal(Boolean(remontee.citeAuthor), true);
    assert.equal(remontee.gpsLatitude, 30.1);
    assert.equal(remontee.gpsLongitude, -9.2);
    validResult = {
      titre: "Les gestes de la récolte",
      analyse: "Les équipes préparent les premières caisses.",
      idee: "Présenter les premiers gestes de la récolte. Mettre en avant l’engagement des équipes.",
      format: "Post simple",
      angle: "Le savoir-faire des équipes sur le terrain.",
      texte_post: makeTestPost(remontee),
      hashtags: ["#Récolte", "#Agriculture", "#SavoirFaire"]
    };

    const original = await readFile(join(root, "media-verger.jpg"));
    assert.ok(original.length > analysisImage.length);
    const encode = value => Buffer.from(value).toString("base64");
    const metadata = [
      `filename ${encode("source.jpg")}`,
      `contentType ${encode("image/jpeg")}`,
      `type ${encode("Photo")}`,
      `remonteeId ${encode(remontee.id)}`,
      `analysisExpected ${encode("1")}`
    ].join(",");
    response = await client.request("/api/uploads", {
      method: "POST",
      headers: { "Tus-Resumable": "1.0.0", "Upload-Length": String(original.length), "Upload-Metadata": metadata }
    });
    assert.equal(response.status, 201);
    const uploadLocation = response.headers.get("location");
    const mediaId = response.headers.get("upload-media-id");
    assert.ok(mediaId);
    response = await client.request(uploadLocation, {
      method: "PATCH",
      headers: { "Tus-Resumable": "1.0.0", "Upload-Offset": "0", "Content-Type": "application/offset+octet-stream" },
      body: original
    });
    assert.equal(response.status, 204);
    assert.equal(providerCalls, 0, "AI waits until the analysis copy has uploaded");

    const analysisStartedAt = Date.now();
    response = await client.request(`/api/media/${mediaId}/analysis`, {
      method: "PUT", headers: { "Content-Type": "image/jpeg" }, body: analysisImage
    });
    assert.equal(response.status, 200);
    response = await client.request(`/api/media/${mediaId}`);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), original, "the compressed analysis image never replaces the HD original");
    let analysisState = "Pending";
    for (let attempt = 0; attempt < 100 && analysisState !== "Done" && analysisState !== "Failed"; attempt += 1) {
      await new Promise(resolve => setTimeout(resolve, 20));
      analysisState = application.database.prepare("SELECT analysis_state AS status FROM remontees WHERE id=?").get(remontee.id).status;
    }
    assert.equal(analysisState, "Done");
    assert.ok(Date.now() - analysisStartedAt < 60_000, "analysis finishes within one minute");
    assert.equal(providerCalls, 3, "invalid model JSON is corrected once, then another model is tried");
    const card = application.database.prepare("SELECT title,analysis,idea,format,angle,post_text AS postText,hashtags_json AS hashtagsJson,status,ai_model AS aiModel FROM cards WHERE remontee_id=? AND archived=0").get(remontee.id);
    assert.deepEqual({ ...card }, {
      title: validResult.titre, analysis: validResult.analyse, idea: validResult.idee,
      format: validResult.format, angle: validResult.angle, postText: validResult.texte_post,
      hashtagsJson: JSON.stringify(validResult.hashtags), status: "AValider", aiModel: "gemini-3.5-flash"
    });

    response = await client.request("/api/remontees", {
      method: "POST",
      body: {
        entityId: entity.id, locationId: location.id, themeId: "recolte",
        note: "Test.", gpsLatitude: 100, gpsLongitude: -9.2,
        media: [{ name: "invalid.jpg", type: "image/jpeg", size: 10 }]
      }
    });
    assert.equal(response.status, 400, "invalid GPS coordinates are rejected");
  } finally {
    if (application.listening) await closeServer(application);
    await rm(dataDir, { recursive: true, force: true });
  }
});

test("the API refuses external binds before Entra ID is configured", () => {
  assert.throws(() => createApplication({
    root, dataDir: join(tmpdir(), `content-ia-refuse-${Date.now()}`),
    env: { NODE_ENV: "development", HOST: "0.0.0.0", AUTH_MODE: "local-dev" }
  }), /localhost/);
});

test("production mode is blocked until company authentication is implemented", () => {
  assert.throws(() => createApplication({
    root, dataDir: join(tmpdir(), `content-ia-refuse-prod-${Date.now()}`),
    env: { NODE_ENV: "production", HOST: "127.0.0.1", AUTH_MODE: "local-dev" }
  }), /Entra ID/);
});
