const DB_NAME = "content-ia-demo";
const DB_VERSION = 2;
const CONTENT_FORMATS = ["Post simple", "Post + photo", "Carrousel", "Vidéo courte", "Article", "Infographie"];
const THEMES = [
  { id: "recolte", fr: "Récolte", en: "Harvest", icon: "🌱", color: "#137a45", bg: "#e7f4ec" },
  { id: "export", fr: "Export", en: "Export", icon: "🚢", color: "#c2571a", bg: "#fdece1" },
  { id: "qualite", fr: "Qualité", en: "Quality", icon: "🧪", color: "#0a6fd6", bg: "#e6f1ff" },
  { id: "rh", fr: "RH", en: "HR", icon: "👥", color: "#7952a0", bg: "#f0eafa" },
  { id: "innovation", fr: "Innovation", en: "Innovation", icon: "💡", color: "#0a6fd6", bg: "#e6f1ff" },
  { id: "autre", fr: "Autre", en: "Other", icon: "✦", color: "#586579", bg: "#e9edf2" }
];
const LEGACY_THEMES = {
  destination: { id: "destination", fr: "Destination", en: "Destination", icon: "◉", color: "#586579", bg: "#e9edf2" },
  rse: { id: "rse", fr: "RSE", en: "CSR", icon: "♧", color: "#586579", bg: "#e9edf2" },
  operations: { id: "operations", fr: "Opérations", en: "Operations", icon: "⚙", color: "#586579", bg: "#e9edf2" }
};
const LABELS = {
  fr: {
    terrain: "Terrain", marketing: "Marketing", demo: "Développement local",
    feed: "Fil terrain", feedTitle: "Le terrain, en direct", feedSub: "Les nouvelles partagées par les équipes.",
    capture: "Injecter", captureTitle: "Partager une info", captureSub: "Une photo, quelques détails, et c'est transmis.",
    mine: "Mes envois", mineTitle: "Mes remontées", mineSub: "Suivez les informations que vous avez partagées.",
    cards: "Cards", cardsTitle: "Content Cards", cardsSub: "Les propositions éditoriales à relire et valider.",
    postsPreview: "Voir les posts analysés", postsPreviewTitle: "Posts analysés", postsPreviewSub: "Aperçu des posts analysés, actualisé après chaque analyse terminée.",
    refreshPosts: "Actualiser", noApprovedPosts: "Aucun post analysé pour le moment", noApprovedPostsText: "Les posts apparaîtront ici dès que leur analyse sera terminée.",
    brief: "Brief", briefTitle: "Brief Excel", briefSub: "Les posts acceptés sont stockés dans un seul fichier Excel.",
    downloadBrief: "Télécharger le fichier Excel",
    kpis: "KPIs", kpisTitle: "Tableau de bord", kpisSub: "Activité calculée à partir des données persistées sur le serveur.",
    settings: "Réglages", settingsTitle: "Profil et réglages", settingsSub: "Profil, fournisseur d’IA et paramètres serveur.",
    hello: "Bonjour", noFeed: "Rien dans le fil pour le moment", noFeedText: "Les informations du terrain apparaîtront ici.",
    toAnalyze: "À analyser", generated: "Cards générées", sources: "Sources", source: "Source",
    photo: "Photo", video: "Vidéo", required: "Obligatoire", entity: "Entité", location: "Localisation",
    name: "Nom", job: "Fonction", theme: "Thème", note: "Note terrain", citeAuthor: "Me citer dans le post",
    postText: "Texte du post", subjectTitle: "Titre du sujet", hashtags: "Hashtags", copyPost: "Copier le texte", copiedPost: "Titre, post et hashtags copiés.",
    regenerate: "Régénérer", copyFailed: "Impossible de copier le texte.",
    chooseTheme: "Choisissez un thème", selectEntity: "Choisir une entité", selectLocation: "Choisir une localisation",
    send: "Envoyer au système", addMedia: "Ajouter une photo ou vidéo", mediaHelp: "Joignez au moins une photo ou vidéo. Le fichier sera envoyé au serveur local avec reprise possible.",
    noMedia: "Une photo ou une vidéo est obligatoire.", whatsapp: "Partager depuis WhatsApp",
    whatsapp1: "Dans WhatsApp, partagez une photo ou une vidéo vers Content IA (Android).",
    whatsapp2: "Complétez le thème et la note, puis envoyez.",
    iphoneTip: "Sur iPhone : enregistrez le média dans Photos, puis choisissez-le ici.",
    compressionFallback: "La photo sera analysée sans compression; l’original reste conservé.",
    statusPending: "À analyser", statusInProgress: "Analyse en cours", statusDone: "À valider",
    statusFailed: "Échec IA", statusNew: "Nouveau", statusReview: "À valider",
    statusApproved: "Validé", statusSent: "Envoyé", statusRejected: "Invalidé",
    createDemoCard: "Créer une card de démonstration", aiUnavailable: "Fournisseur d’IA non configuré. Ajoutez la clé Gemini ou Claude dans le fichier .env du serveur.",
    all: "Tous", validate: "Valider",
    invalidate: "Invalider", revise: "Réexaminer", save: "Enregistrer les modifications", sentLock: "Card envoyée : lecture seule.",
    original: "Information source", analysis: "Analyse éditoriale", idea: "Idée de contenu",
    title: "Titre", format: "Format", angle: "Angle", author: "Auteur", created: "Date",
    recipient: "Destinataire", objective: "Objectif", tone: "Ton", cadence: "Cadence", language: "Langue",
    kpiRemontees: "Remontées reçues", kpiCards: "Cards générées",
    target: "Cible", reached: "Atteinte", notReached: "Non atteinte", noTarget: "Suivi", sinceStart: "Depuis le début du pilote", period: "Période", demoKpi: "Données locales de démonstration",
    profile: "Mon profil", preferredLanguage: "Langue", demoRole: "Rôle affiché en démo",
    demoRoleHelp: "Ce changement sert uniquement à prévisualiser les écrans. Il ne crée ni compte ni autorisation.",
    switchMarketing: "Marketing", switchTerrain: "Terrain", pilotStart: "Début du pilote",
    integrations: "Services à connecter", integrationsText: "Serveur limité à cet ordinateur. Microsoft Entra ID, SQL/Azure et le HTTPS seront activés à l’étape de déploiement.",
    provider: "Fournisseur d’IA", aiModel: "Modèle", saveProvider: "Enregistrer le fournisseur", apiKeyConfigured: "Clé configurée côté serveur", apiKeyMissing: "Clé à ajouter dans .env", noSecretsInBrowser: "La clé reste dans le serveur ; elle n’est jamais enregistrée dans le navigateur.",
    providerSaved: "Fournisseur d’IA enregistré.", uploadProgress: "Téléversements de médias", uploading: "Envoi en cours", retryUpload: "Reprendre l’envoi", aiError: "Analyse IA échouée", userManagement: "Utilisateurs et rôles", referenceData: "Entités et localisations", addReference: "Ajouter", active: "Actif", inactive: "Désactivé", generateCard: "Générer la Content Card", retryAnalysis: "Relancer l’analyse", analysisInProgress: "Analyse IA en cours…",
    resetConfirmTitle: "Réinitialiser la démo ?", resetConfirmText: "Toutes les remontées et cards enregistrées dans ce navigateur seront supprimées. Cette action est irréversible.",
    logout: "Se déconnecter", logoutConfirmTitle: "Se déconnecter ?", logoutConfirmText: "Vous reviendrez à la page de choix entre Terrain et Marketing.", logoutSuccess: "Vous êtes déconnecté.",
    installTitle: "Installer Content IA", installAndroid: "Ajoutez l'application à l'écran d'accueil depuis le menu de votre navigateur.",
    installApple: "Sur iPhone : touchez Partager, puis « Sur l'écran d'accueil ».",
    successTitle: "Remontée enregistrée", successText: "Votre information est enregistrée sur le serveur local.",
    sent: "Envoyé", centralized: "Centralisé", aiStep: "Analyse IA",
    another: "Partager une autre info", backFeed: "Retour au fil", mySubmissions: "Mes envois",
    cancel: "Annuler", confirm: "Confirmer", moveUp: "Monter", moveDown: "Descendre", remove: "Retirer",
    toastSaved: "Modifications enregistrées.",
    toastValidated: "Card validée.", toastRejected: "Card invalidée.", toastSubmitted: "Remontée enregistrée sur le serveur local.",
    toastInstall: "Pour installer, utilisez le menu de votre navigateur.",
    processing: "La remontée est enregistrée. L’analyse par Gemini ou Claude se fait sur le serveur, sans publier de contenu.",
    notePlaceholder: "Ex. Début récolte : premier lot prêt pour l'export…",
    setTheme: "Choisir un thème", installDismiss: "Plus tard", signIn: "Se connecter au serveur local",
    signInNote: "Connexion Microsoft Entra ID pour les profils Terrain et Marketing. Cette version locale utilise des profils de démonstration.",
    welcomeTagline: "Transformer l'expertise terrain en actifs de communication.",
    welcomeIntro: "Une application mobile privée pour partager les informations du terrain avec le marketing.",
    status: "Statut", filters: "Filtrer par thème", edit: "Modifier", readOnly: "Envoyée · verrouillée",
    post: "POST", noCards: "Aucune card pour le moment", noCardsText: "Les cards de démonstration apparaîtront après une remontée.",
    createdOnDevice: "Enregistré sur cet appareil", savedOnServer: "Enregistré sur le serveur", brand: "Domaines Agricoles", offline: "Serveur local · développement",
    localeFr: "Français", localeEn: "English", cardDetail: "Détail de la card", submissionDetail: "Détail de la remontée",
    submissionDetailSub: "Informations partagées par l’équipe terrain.", viewDetails: "Voir le détail", backToList: "Retour à la liste",
    mediaOrigin: "Média lié à la remontée et conservé dans le stockage privé du serveur.",
    emptyMine: "Aucune remontée", emptyMineText: "Partagez votre première information terrain.",
    notFound: "Élément introuvable.", dashboardPhase: "Phase 1 · Pilote export",
    analyze: "Créer une card démo", approvalNeeded: "Validation marketing requise",
    savedLanguage: "Langue enregistrée.", savedRole: "Rôle de démonstration modifié.",
    settings: "Réglages", profile: "Profil", demoLabel: "DÉMO", statusDraft: "Brouillon"
  },
  en: {
    terrain: "Field team", marketing: "Marketing", demo: "Local development",
    feed: "Field feed", feedTitle: "From the field", feedSub: "Updates shared by the teams.",
    capture: "Capture", captureTitle: "Share an update", captureSub: "A photo, a few details, and it's recorded.",
    mine: "My uploads", mineTitle: "My updates", mineSub: "Follow the information you have shared.",
    cards: "Cards", cardsTitle: "Content Cards", cardsSub: "Editorial ideas for review and approval.",
    postsPreview: "View analyzed posts", postsPreviewTitle: "Analyzed posts", postsPreviewSub: "Analyzed posts preview, automatically refreshed after each completed analysis.",
    refreshPosts: "Refresh", noApprovedPosts: "No analyzed posts yet", noApprovedPostsText: "Posts will appear here as soon as analysis is complete.",
    brief: "Brief", briefTitle: "Excel brief", briefSub: "Accepted posts are stored in one Excel file.",
    downloadBrief: "Download Excel file",
    kpis: "KPIs", kpisTitle: "Dashboard", kpisSub: "Activity calculated from persistent server data.",
    settings: "Settings", settingsTitle: "Profile and settings", settingsSub: "Profile, AI provider, and server settings.",
    hello: "Hello", noFeed: "Nothing in the feed yet", noFeedText: "Field updates will appear here.",
    toAnalyze: "To analyze", generated: "Cards created", sources: "Sources", source: "Source",
    photo: "Photo", video: "Video", required: "Required", entity: "Entity", location: "Location",
    name: "Name", job: "Job title", theme: "Theme", note: "Field note", citeAuthor: "Mention me in the post",
    postText: "Post text", subjectTitle: "Subject title", hashtags: "Hashtags", copyPost: "Copy post", copiedPost: "Title, post and hashtags copied.",
    regenerate: "Regenerate", copyFailed: "Could not copy the post.",
    chooseTheme: "Choose a theme", selectEntity: "Choose an entity", selectLocation: "Choose a location",
    send: "Send to system", addMedia: "Add a photo or video", mediaHelp: "Attach at least one photo or video. The file is uploaded to the local server with resumable transfer.",
    noMedia: "A photo or video is required.", whatsapp: "Share from WhatsApp",
    whatsapp1: "In WhatsApp, share a photo or video to Content IA (Android).",
    whatsapp2: "Choose a theme and add a note, then submit.",
    iphoneTip: "On iPhone: save the media to Photos, then select it here.",
    compressionFallback: "The photo will be analyzed without compression; the original is preserved.",
    statusPending: "To analyze", statusInProgress: "Analysis in progress", statusDone: "For review",
    statusFailed: "AI failed", statusNew: "New", statusReview: "For review",
    statusApproved: "Approved", statusSent: "Sent", statusRejected: "Rejected",
    createDemoCard: "Create demo card", aiUnavailable: "AI provider not configured. Add the Gemini or Claude key to the server's .env file.",
    all: "All", validate: "Approve",
    invalidate: "Reject", revise: "Reopen", save: "Save changes", sentLock: "Sent card: read-only.",
    original: "Source information", analysis: "Editorial analysis", idea: "Content idea",
    title: "Title", format: "Format", angle: "Angle", author: "Author", created: "Date",
    recipient: "Recipient", objective: "Objective", tone: "Tone", cadence: "Cadence", language: "Language",
    kpiRemontees: "Updates received", kpiCards: "Cards created",
    target: "Target", reached: "Reached", notReached: "Not reached", noTarget: "Tracking", sinceStart: "Since pilot start", period: "Period", demoKpi: "Local demo data",
    profile: "My profile", preferredLanguage: "Language", demoRole: "Displayed demo role",
    demoRoleHelp: "This setting only previews screens. It creates no account or authorization.",
    switchMarketing: "Marketing", switchTerrain: "Field team", pilotStart: "Pilot start",
    integrations: "Services to connect", integrationsText: "Server is restricted to this computer. Microsoft Entra ID, SQL/Azure and HTTPS will be enabled at deployment.",
    provider: "AI provider", aiModel: "Model", saveProvider: "Save provider", apiKeyConfigured: "Key configured on server", apiKeyMissing: "Add key to server .env", noSecretsInBrowser: "The API key stays on the server and is never stored in the browser.",
    providerSaved: "AI provider saved.", uploadProgress: "Media uploads", uploading: "Uploading", retryUpload: "Resume upload", aiError: "AI analysis failed", userManagement: "Users and roles", referenceData: "Entities and locations", addReference: "Add", active: "Active", inactive: "Disabled", generateCard: "Generate Content Card", retryAnalysis: "Retry analysis", analysisInProgress: "AI analysis in progress…",
    resetConfirmTitle: "Reset this demo?", resetConfirmText: "All updates and cards saved in this browser will be deleted. This cannot be undone.",
    logout: "Log out", logoutConfirmTitle: "Log out?", logoutConfirmText: "You will return to the page where you can choose Field team or Marketing.", logoutSuccess: "You are logged out.",
    installTitle: "Install Content IA", installAndroid: "Add the app to your home screen from your browser menu.",
    installApple: "On iPhone: tap Share, then “Add to Home Screen”.",
    successTitle: "Update recorded", successText: "Your update is stored on the local server.",
    sent: "Sent", centralized: "Centralized", aiStep: "AI analysis",
    another: "Share another update", backFeed: "Back to feed", mySubmissions: "My uploads",
    cancel: "Cancel", confirm: "Confirm", moveUp: "Move up", moveDown: "Move down", remove: "Remove",
    toastSaved: "Changes saved.",
    toastValidated: "Card approved.", toastRejected: "Card rejected.", toastSubmitted: "Update saved to the local server.",
    toastInstall: "Use your browser menu to install the app.",
    processing: "Your update is saved. Gemini or Claude analyses it on the server; no content is published.",
    notePlaceholder: "e.g. Harvest starts: first batch ready for export…",
    setTheme: "Choose a theme", installDismiss: "Later", signIn: "Sign in to the local server",
    signInNote: "Microsoft Entra ID sign-in for Field and Marketing profiles. This local version uses demo profiles.",
    welcomeTagline: "Turning field expertise into communication assets.",
    welcomeIntro: "A private mobile app for sharing field updates with marketing.",
    status: "Status", filters: "Filter by theme", edit: "Edit", readOnly: "Sent · locked",
    post: "POST", noCards: "No cards yet", noCardsText: "Demo cards will appear after a field update.",
    createdOnDevice: "Saved on this device", savedOnServer: "Saved on server", brand: "Domaines Agricoles", offline: "Local development server",
    localeFr: "Français", localeEn: "English", cardDetail: "Card details", submissionDetail: "Update details",
    submissionDetailSub: "Information shared by the field team.", viewDetails: "View details", backToList: "Back to list",
    mediaOrigin: "Media is attached to the field update and stored privately on the server.",
    emptyMine: "No updates", emptyMineText: "Share your first field update.",
    notFound: "Item not found.", dashboardPhase: "Phase 1 · Export pilot",
    analyze: "Create demo card", approvalNeeded: "Marketing approval required",
    savedLanguage: "Language saved.", savedRole: "Demo role changed.",
    settings: "Settings", profile: "Profile", demoLabel: "DEMO", statusDraft: "Draft"
  }
};

const app = document.querySelector("#app");
const toastElement = document.querySelector("#toast");
const pendingFiles = [];
const state = {
  view: "welcome",
  role: localStorage.getItem("cia-role") || "terrain",
  lang: localStorage.getItem("cia-lang") || (navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en"),
  themeFilter: "all",
  statusFilter: "all",
  selectedCardId: null,
  selectedSubmissionId: null,
  submissionReturnView: "feed",
  activeSubmissionId: null,
  installPrompt: null,
  authenticated: false,
  serverMode: false,
  csrfToken: "",
  currentUser: null,
  serverSettings: null,
  entities: [],
  locations: [],
  themes: THEMES,
  mediaCache: new Map(),
  pendingUploads: 0,
  uploadQueues: new Set(),
  kpiPeriod: "pilot"
};
const SERVER_ENTITY_CHANGES = new Map();
const processingUploadQueues = new Set();
let database;
let toastTimer;

const t = key => LABELS[state.lang][key] || LABELS.fr[key] || key;
const homeViewForRole = role => role === "marketing" ? "feed" : "capture";
const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const themeById = id => {
  const theme = state.themes.find(item => item.id === id)
    || THEMES.find(item => item.id === id)
    || LEGACY_THEMES[id]
    || THEMES[0];
  return {
    ...theme,
    fr: theme.fr || theme.labelFr || theme.label_fr,
    en: theme.en || theme.labelEn || theme.label_en,
    bg: theme.bg || theme.backgroundColor || theme.background_color
  };
};
const themeName = id => themeById(id)[state.lang];
const dateLabel = value => new Intl.DateTimeFormat(state.lang, { dateStyle: "medium" }).format(new Date(value));
const relativeDate = value => {
  const days = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 86400000));
  if (days === 0) return state.lang === "fr" ? "Aujourd'hui" : "Today";
  if (days === 1) return state.lang === "fr" ? "Hier" : "Yesterday";
  return state.lang === "fr" ? `Il y a ${days} j` : `${days}d ago`;
};
const uid = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

function icon(name) {
  const paths = {
    sprout: '<path d="M12 21v-9m0 4c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7Zm0-3c0-4.5 2.5-7 7-7 0 4.5-2.5 7-7 7Z"/>',
    feed: '<path d="M4 5h16M4 10h16M4 15h10M4 20h8"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    card: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/>',
    brief: '<path d="M4 5h16M4 10h16M4 15h10M4 20h8"/><path d="m17 17 2 2 4-5"/>',
    chart: '<path d="M4 19V5m0 14h17"/><path d="m7 15 4-4 3 2 6-7"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" transform="translate(-1 -1)"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    up: '<path d="m6 14 6-6 6 6"/>',
    down: '<path d="m6 10 6 6 6-6"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
    sparkle: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.sprout}</svg>`;
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const store of ["remontees", "cards", "media", "shared"]) {
        if (!db.objectStoreNames.contains(store)) db.createObjectStore(store, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function storeRequest(storeName, mode, action) {
  return new Promise((resolve, reject) => {
    const tx = database.transaction(storeName, mode);
    const request = action(tx.objectStore(storeName));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    tx.onabort = () => reject(tx.error || new Error("Local storage transaction failed"));
  });
}

async function fetchWithCsrfRefresh(path, options) {
  const request = { ...options, credentials: "same-origin", cache: options.cache || "no-store" };
  let response = await fetch(path, request);
  if (response.status !== 403) return response;
  const error = await response.clone().json().catch(() => null);
  if (error?.error !== "csrf_failed") return response;
  const sessionResponse = await fetch("/api/session", { credentials: "same-origin", cache: "no-store" });
  if (!sessionResponse.ok) return response;
  const session = await sessionResponse.json();
  if (!session.authenticated || !session.csrfToken) return response;
  state.csrfToken = session.csrfToken;
  const headers = new Headers(options.headers);
  headers.set("X-CSRF-Token", state.csrfToken);
  response = await fetch(path, { ...request, headers });
  return response;
}

async function apiRequest(path, { method = "GET", body, headers = {}, cache = "no-store" } = {}) {
  const requestHeaders = new Headers(headers);
  if (state.csrfToken && !["GET", "HEAD"].includes(method)) requestHeaders.set("X-CSRF-Token", state.csrfToken);
  if (body !== undefined && !(body instanceof Blob) && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
    body = JSON.stringify(body);
  }
  const response = await fetchWithCsrfRefresh(path, { method, headers: requestHeaders, body, cache });
  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try { message = (await response.json()).message || message; } catch {}
    if (response.status === 401 && state.authenticated) {
      state.authenticated = false;
      state.currentUser = null;
      state.csrfToken = "";
      state.view = "welcome";
      render();
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  if (response.status === 204) return null;
  return response;
}

async function getAll(store) {
  if (!state.authenticated) return storeRequest(store, "readonly", objectStore => objectStore.getAll());
  if (store === "shared" || store === "media") return storeRequest(store, "readonly", objectStore => objectStore.getAll());
  if (store === "remontees" || store === "my-remontees") {
    const path = store === "my-remontees" || state.role !== "marketing" ? "/api/my/remontees" : "/api/remontees";
    const response = await apiRequest(path);
    return (await response.json()).remontees.map(record => normalizeSubmission(record));
  }
  if (store === "cards") return (await (await apiRequest("/api/cards")).json()).cards.map(normalizeCard);
  throw new Error(`Unknown application data collection: ${store}`);
}

async function getById(store, id) {
  if (!state.authenticated || store === "shared" || store === "media") {
    if (store === "media" && state.authenticated) {
      const cached = await storeRequest("media", "readonly", objectStore => objectStore.get(id));
      if (cached?.blob) return cached;
      const response = await apiRequest(`/api/media/${encodeURIComponent(id)}`);
      const descriptor = state.mediaCache.get(id);
      return {
        id, blob: await response.blob(),
        name: descriptor?.originalFileName || "media",
        type: descriptor?.type?.toLowerCase() || "photo"
      };
    }
    return storeRequest(store, "readonly", objectStore => objectStore.get(id));
  }
  if (store === "remontees") {
    const record = (await (await apiRequest(`/api/remontees/${encodeURIComponent(id)}`)).json()).remontee;
    return normalizeSubmission(record);
  }
  if (store === "cards") return normalizeCard((await (await apiRequest(`/api/cards/${encodeURIComponent(id)}`)).json()).card);
  throw new Error(`Unknown application data collection: ${store}`);
}

async function put(store, item) {
  if (!state.authenticated || ["shared", "media"].includes(store)) return storeRequest(store, "readwrite", objectStore => objectStore.put(item));
  if (store === "cards") {
    let current = await getById("cards", item.id);
    if (!current) throw new Error("La Content Card n’existe plus.");
    if (current.status !== item.status) {
      const response = await apiRequest(`/api/cards/${encodeURIComponent(item.id)}/status`, { method: "PUT", body: { status: item.status } });
      current = (await response.json()).card;
    }
    const changes = {};
    for (const key of ["title", "analysis", "idea", "format", "angle", "themeId", "postText", "hashtags"]) {
      if (item[key] !== current[key]) changes[key] = item[key];
    }
    if (Object.keys(changes).length) {
      const response = await apiRequest(`/api/cards/${encodeURIComponent(item.id)}`, { method: "PATCH", body: changes });
      current = (await response.json()).card;
    }
    SERVER_ENTITY_CHANGES.set(item.id, item.status);
    return current;
  }
  if (store === "remontees") throw new Error("Les remontées sont en lecture seule après leur création.");
  throw new Error(`Cannot update ${store} through this operation.`);
}

const removeFromStore = (store, id) => storeRequest(store, "readwrite", objectStore => objectStore.delete(id));

function normalizeSubmission(record) {
  for (const media of record.media || []) state.mediaCache.set(media.id, media);
  return { ...record, mediaIds: (record.media || []).map(media => media.id) };
}

function normalizeCard(card) {
  for (const media of card.media || []) state.mediaCache.set(media.id, media);
  return { ...card, hashtags: Array.isArray(card.hashtags) ? card.hashtags : [], archived: Boolean(card.archived) };
}

async function seedData() {
  const existing = await getAll("remontees");
  if (existing.length) return;
  const now = Date.now();
  const sampleSubmissions = [
    {
      id: "sample-1", authorId: "demo-user", authorName: "Amina El Idrissi", jobTitle: "Responsable qualité",
      entity: "Domaine Agadir", location: "Station Souss", themeId: "qualite",
      note: "Les équipes terminent le contrôle qualité du premier lot de clémentines de la saison.",
      createdAt: new Date(now - 3600000).toISOString(), mediaIds: [], analysisState: "Pending"
    },
    {
      id: "sample-2", authorId: "demo-user", authorName: "Youssef Benali", jobTitle: "Chef de verger",
      entity: "Domaine Berkane", location: "Verger Atlas", themeId: "recolte",
      note: "Début de récolte. Les équipes préparent les premières caisses pour le conditionnement.",
      createdAt: new Date(now - 86400000).toISOString(), mediaIds: [], analysisState: "Pending"
    },
    {
      id: "sample-3", authorId: "demo-user", authorName: "Salma Amrani", jobTitle: "Coordinatrice export",
      entity: "Domaine Agadir", location: "Station Souss", themeId: "export",
      note: "Préparation des palettes en vue de la prochaine expédition.",
      createdAt: new Date(now - 4 * 86400000).toISOString(), mediaIds: [], analysisState: "Pending"
    }
  ];
  for (const item of sampleSubmissions) await put("remontees", item);
  const sampleCards = [
    {
      id: "sample-card-1", submissionId: "sample-1", title: "Le contrôle qualité au cœur de la récolte",
      analysis: "Brouillon de démonstration. La connexion à Claude est nécessaire pour une analyse éditoriale réelle.",
      idea: "Présenter le savoir-faire des équipes qui accompagnent les premiers lots de la saison, du contrôle qualité à la préparation.",
      format: "Post + photo", angle: "Les gestes et l'expertise des équipes.", themeId: "qualite",
      status: "AValider", createdAt: new Date(now - 3000000).toISOString(), demo: true
    },
    {
      id: "sample-card-2", submissionId: "sample-2", title: "Les premiers gestes de la récolte",
      analysis: "Brouillon de démonstration. Cette proposition ne provient pas d'une analyse par intelligence artificielle.",
      idea: "Mettre en lumière la mobilisation des équipes et les premières étapes de la récolte.",
      format: "Post simple", angle: "Le travail des équipes sur le terrain.", themeId: "recolte",
      status: "Valide", createdAt: new Date(now - 20 * 3600000).toISOString(), demo: true
    }
  ];
  for (const item of sampleCards) await put("cards", item);
}

function statusKey(status) {
  return ({ Nouveau: "statusNew", AValider: "statusReview", Valide: "statusApproved", Envoye: "statusSent", Invalide: "statusRejected" })[status] || "statusNew";
}

function statusClass(status) {
  return ({ AValider: "review", Valide: "approved", Envoye: "sent", Invalide: "rejected" })[status] || "";
}

function statusPill(status) {
  return `<span class="status-pill ${statusClass(status)}">${safe(t(statusKey(status)))}</span>`;
}

function themePill(themeId) {
  const theme = themeById(themeId);
  return `<span class="theme-pill" style="--theme-color:${theme.color};--theme-bg:${theme.bg}">${theme.icon} ${safe(themeName(theme.id))}</span>`;
}

function mediaPlaceholder() {
  return `<div class="thumb" aria-label="${safe(t("photo"))}">${icon("sprout")}</div>`;
}

async function mediaElement(ids = [], cssClass = "thumb") {
  const mediaId = ids[0];
  if (!mediaId) return mediaPlaceholder();
  const cachedUrl = state.mediaCache.get(`url:${mediaId}`);
  if (cachedUrl) {
    const record = state.mediaCache.get(mediaId);
    return `<div class="${cssClass}">${record?.type === "Video" || record?.type === "video"
      ? `<video src="${cachedUrl}" muted playsinline aria-label="${safe(record.originalFileName || record.name || "Video")}"></video>`
      : `<img src="${cachedUrl}" alt="${safe(record?.originalFileName || record?.name || "Photo")}">`}</div>`;
  }
  const record = await getById("media", mediaId);
  if (!record?.blob) return mediaPlaceholder();
  const url = URL.createObjectURL(record.blob);
  state.mediaCache.set(`url:${mediaId}`, url);
  const isVideo = record.type === "video" || record.type === "Video";
  return `<div class="${cssClass}">${isVideo
    ? `<video src="${url}" muted playsinline aria-label="${safe(record.name)}"></video>`
    : `<img src="${url}" alt="${safe(record.name)}">`}</div>`;
}

function pageTitle() {
  const titleMap = {
    feed: ["feedTitle", "feedSub"], capture: ["captureTitle", "captureSub"],
    mine: ["mineTitle", "mineSub"], cards: ["cardsTitle", "cardsSub"],
    "posts-preview": ["postsPreviewTitle", "postsPreviewSub"],
    card: ["cardDetail", "cardsSub"], submission: ["submissionDetail", "submissionDetailSub"],
    brief: ["briefTitle", "briefSub"],
    kpis: ["kpisTitle", "kpisSub"], settings: ["settingsTitle", "settingsSub"],
    success: ["successTitle", "successText"]
  };
  return titleMap[state.view] || titleMap.feed;
}

function headerMarkup() {
  const [titleKey, subKey] = pageTitle();
  const roleLabel = state.role === "marketing" ? t("marketing") : t("terrain");
  return `<header class="app-header">
    <div class="brand-mark">${icon("sprout")}</div>
    <div class="brand-copy"><div class="brand-name">${safe(t("brand"))}</div><div class="brand-caption">${safe(t("offline"))}</div></div>
    <span class="role-pill">${safe(roleLabel)}</span>
    <button class="icon-button" data-action="navigate" data-view="settings" aria-label="${safe(t("settings"))}">${icon("gear")}</button>
  </header>
  <div class="page-heading"><div class="eyebrow">${safe(t("demo"))}</div><h1>${safe(t(titleKey))}</h1><p class="page-subtitle">${safe(t(subKey))}</p></div>`;
}

function navigationMarkup() {
  const nav = state.role === "marketing"
    ? [["feed", "feed", "feed"], ["cards", "card", "cards"], ["capture", "plus", "capture"], ["brief", "brief", "brief"], ["kpis", "chart", "kpis"]]
    : [["feed", "feed", "feed"], ["capture", "plus", "capture"], ["mine", "card", "mine"]];
  return `<nav class="bottom-nav" aria-label="Navigation principale">${nav.map(([view, glyph, label]) => {
    const isCapture = view === "capture";
    return `<button class="nav-item ${state.view === view ? "active" : ""} ${isCapture ? "capture-nav" : ""}" data-action="navigate" data-view="${view}" aria-label="${safe(t(label))}">
      ${icon(glyph)}${isCapture ? "" : `<span>${safe(t(label))}</span>`}
    </button>`;
  }).join("")}</nav>`;
}

function demoBanner() {
  return `<aside class="demo-banner"><span aria-hidden="true">ⓘ</span><div><strong>${safe(t("offline"))}</strong>${safe(t("integrationsText"))}</div></aside>`;
}

async function renderFeed(mineOnly = false) {
  let submissions = await getAll(mineOnly ? "my-remontees" : "remontees");
  submissions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const cards = state.role === "marketing" && !mineOnly ? await getAll("cards") : [];
  const themes = ["all", ...state.themes.map(item => item.id)];
  const showStats = state.role === "marketing" && !mineOnly;
  const visibleSubmissions = submissions.filter(item => !mineOnly && state.themeFilter !== "all" ? item.themeId === state.themeFilter : true);
  const feedItems = [];
  for (const item of visibleSubmissions) {
    const media = await mediaElement(item.mediaIds);
    const card = cards.find(entry => entry.submissionId === item.id && !entry.archived);
    const hasCard = Boolean(card);
    const analysisLabel = item.analysisState === "Done" ? t("statusDone") : item.analysisState === "Failed" ? t("statusFailed") : item.analysisState === "InProgress" ? t("analysisInProgress") : t("statusPending");
    feedItems.push(`<article class="surface feed-card">
      <button type="button" class="feed-card-main" data-action="open-submission" data-id="${safe(item.id)}">
        ${media}<div class="feed-copy">
        <div class="feed-meta"><span class="feed-author">${safe(item.authorName)}</span><span>· ${safe(item.jobTitle || "")}</span></div>
        <div class="feed-meta">${safe(item.entity)} · ${safe(item.location)} · ${safe(relativeDate(item.createdAt))}</div>
        <p class="feed-note">${safe(item.note)}</p>
        <span class="feed-open-hint">${safe(t("viewDetails"))} &rarr;</span>
      </div></button>
      ${showStats && hasCard && (card.postText || card.idea) ? `<button type="button" class="feed-generated" data-action="open-card" data-id="${safe(card.id)}">
        <div class="feed-generated-title">${safe(card.title)}</div>
        <p class="feed-generated-text">${safe(card.postText || card.idea)}</p>
      </button>` : ""}
      <div class="feed-footer">${themePill(item.themeId)}
        ${showStats ? hasCard ? `<button class="text-button" data-action="open-card" data-id="${safe(card.id)}">${safe(t(statusKey(card.status)))} ${icon("back")}</button>` : item.analysisState === "InProgress" ? `<span class="status-pill">${safe(analysisLabel)}</span>` : `<span class="status-pill ${item.analysisState === "Failed" ? "rejected" : ""}">${safe(analysisLabel)}</span>${item.mediaIds.length ? `<button class="text-button" data-action="create-card" data-id="${safe(item.id)}">${safe(t(item.analysisState === "Failed" ? "retryAnalysis" : "generateCard"))}</button>` : ""}` : `<span class="status-pill">${safe(t(state.serverMode ? "savedOnServer" : "createdOnDevice"))}</span>`}
      </div>
      ${showStats && item.analysisState === "Failed" && item.analysisError ? `<div class="analysis-error">${safe(item.analysisError)}</div>` : ""}
    </article>`);
  }
  return `${showStats ? `<div class="metrics">
      <div class="metric"><strong>${submissions.filter(item => item.analysisState !== "Done").length}</strong><span>${safe(t("toAnalyze"))}</span></div>
      <div class="metric"><strong>${cards.filter(item => !item.archived).length}</strong><span>${safe(t("generated"))}</span></div>
      <div class="metric"><strong>${submissions.length}</strong><span>${safe(t("sources"))}</span></div>
    </div>` : ""}
    ${!mineOnly && state.role === "marketing" ? `<div class="filter-row" aria-label="${safe(t("filters"))}">${themes.map(id => `<button class="filter-chip ${state.themeFilter === id ? "active" : ""}" data-action="theme-filter" data-theme="${id}">${id === "all" ? safe(t("all")) : safe(themeName(id))}</button>`).join("")}</div>` : ""}
    <div class="feed-list">${feedItems.length ? feedItems.join("") : `<div class="surface empty-state"><div class="empty-icon">🌿</div><strong>${safe(mineOnly ? t("emptyMine") : t("noFeed"))}</strong><p>${safe(mineOnly ? t("emptyMineText") : t("noFeedText"))}</p></div>`}</div>`;
}

async function renderCapture() {
  const shareText = new URLSearchParams(location.search).get("shared") === "1";
  const sharedNote = localStorage.getItem("cia-prefill-note") || "";
  const sharedFiles = await getAll("shared");
  if (shareText && sharedFiles.length && !pendingFiles.length) {
    for (const entry of sharedFiles) {
      if (entry.blob) pendingFiles.push({ file: entry.blob, type: entry.type, name: entry.name });
      await removeFromStore("shared", entry.id);
    }
    if (sharedNote) localStorage.setItem("cia-prefill-note", sharedNote);
    localStorage.removeItem("cia-shared-text");
  }
  const prefill = safe(localStorage.getItem("cia-prefill-note") || "");
  const filesPreview = pendingFiles.map((item, index) => {
    const url = URL.createObjectURL(item.file);
    return `<div class="preview-item">${item.type === "video" ? `<video src="${url}" muted></video>` : `<img src="${url}" alt="${safe(item.name)}">`}<button class="preview-remove" data-action="remove-file" data-index="${index}" aria-label="${safe(t("remove"))}">×</button></div>`;
  }).join("");
  const lastEntityId = localStorage.getItem("cia-last-entity") || "";
  const selectedEntityId = state.entities.some(entity => entity.id === lastEntityId) ? lastEntityId : "";
  const locationResponse = selectedEntityId
    ? await apiRequest(`/api/locations?entityId=${encodeURIComponent(selectedEntityId)}`)
    : null;
  const availableLocations = locationResponse ? (await locationResponse.json()).locations : [];
  return `<form id="capture-form" class="surface capture-card">
    <div class="field">
      <div class="field-label">${safe(t("photo"))} / ${safe(t("video"))}</div>
      <div class="media-buttons">
        <button type="button" class="media-pick" data-action="pick-photo">${icon("camera")}<span>${safe(t("photo"))}</span></button>
        <button type="button" class="media-pick" data-action="pick-video">${icon("video")}<span>${safe(t("video"))}</span></button>
      </div>
      ${filesPreview ? `<div class="preview-list">${filesPreview}</div>` : ""}
    </div>
    <div class="field"><label for="entity">${safe(t("entity"))}</label><select id="entity" required><option value="">${safe(t("selectEntity"))}</option>${state.entities.map(entity => `<option value="${safe(entity.id)}" ${selectedEntityId === entity.id ? "selected" : ""}>${safe(entity.name)}</option>`).join("")}<option value="__add_entity">${state.lang === "fr" ? "+ Ajouter un domaine" : "+ Add a domain"}</option></select></div>
    <div class="field"><label for="location">${safe(t("location"))}</label><select id="location" required ${selectedEntityId ? "" : "disabled"}><option value="">${safe(t("selectLocation"))}</option>${availableLocations.map(location => `<option value="${safe(location.id)}">${safe(location.name)}</option>`).join("")}<option value="__add_location">${state.lang === "fr" ? "+ Ajouter une localisation" : "+ Add a location"}</option></select></div>
    <div class="field"><label for="author-name">${safe(t("name"))}</label><input id="author-name" autocomplete="name" maxlength="120" required value="${safe(pendingFiles.fullName ?? state.currentUser?.fullName ?? "")}"></div>
    <div class="field"><label for="job-title">${safe(t("job"))}</label><input id="job-title" maxlength="120" required value="${safe(pendingFiles.jobTitle ?? state.currentUser?.jobTitle ?? "")}"></div>
    <div class="field"><span class="field-label">${safe(t("theme"))}</span><div class="theme-grid">${state.themes.map(theme => `<button type="button" class="theme-choice ${pendingFiles.themeId === theme.id ? "selected" : ""}" style="--theme-color:${theme.color};--theme-bg:${theme.backgroundColor || theme.bg}" data-action="select-theme" data-theme="${theme.id}"><span>${theme.icon}</span><span>${safe(themeName(theme.id))}</span></button>`).join("")}</div></div>
    <label class="checkbox-field"><input id="cite-author" type="checkbox" ${pendingFiles.citeAuthor ? "checked" : ""}><span>${safe(t("citeAuthor"))}</span></label>
    <div class="field"><label for="field-note">${safe(t("note"))} <span>· ${safe(t("required"))}</span></label><textarea id="field-note" maxlength="1000" required placeholder="${safe(t("notePlaceholder"))}">${prefill}</textarea></div>
    <button class="primary-button" type="submit">${icon("plus")}${safe(t("send"))}</button>
  </form>`;
}

async function renderCards() {
  const cards = (await getAll("cards")).filter(item => !item.archived).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const statusOptions = [["all", "all"], ["Nouveau", "statusNew"], ["AValider", "statusReview"], ["Valide", "statusApproved"], ["Envoye", "statusSent"], ["Invalide", "statusRejected"]];
  const filtered = cards.filter(item => (state.statusFilter === "all" || item.status === state.statusFilter) && (state.themeFilter === "all" || item.themeId === state.themeFilter));
  const cardMarkup = [];
  for (const item of filtered) {
    const submission = await getById("remontees", item.submissionId);
    const media = await mediaElement(submission?.mediaIds);
    cardMarkup.push(`<button class="surface card-row" data-action="open-card" data-id="${safe(item.id)}" style="width:100%;text-align:left">
      ${media}<div class="card-row-copy"><div class="feed-meta">${themePill(item.themeId)} ${statusPill(item.status)}</div>
        <div class="card-row-title">${safe(item.title)}</div><div class="card-row-meta">${safe(item.format)} · ${safe(dateLabel(item.createdAt))}</div>
        ${item.postText || item.idea ? `<p class="card-row-preview">${safe(item.postText || item.idea)}</p>` : ""}
      </div></button>`);
  }
  return `<div class="filter-row">${statusOptions.map(([value, key]) => `<button class="filter-chip ${state.statusFilter === value ? "active" : ""}" data-action="status-filter" data-status="${value}">${safe(t(key))}</button>`).join("")}</div>
  <div class="filter-row">${[["all", t("all")], ...THEMES.map(theme => [theme.id, themeName(theme.id)])].map(([value, label]) => `<button class="filter-chip ${state.themeFilter === value ? "active" : ""}" data-action="theme-filter" data-theme="${value}">${safe(label)}</button>`).join("")}</div>
  <div class="posts-preview-actions">
    <button class="secondary-button" data-action="navigate" data-view="posts-preview">${safe(t("postsPreview"))}</button>
  </div>
  <div class="card-list">${cardMarkup.length ? cardMarkup.join("") : `<div class="surface empty-state"><div class="empty-icon">✦</div><strong>${safe(t("noCards"))}</strong><p>${safe(t("noCardsText"))}</p></div>`}</div>`;
}

async function getAcceptedPosts() {
  return state.serverMode
    ? (await (await apiRequest("/api/exports/posts")).json()).posts
    : (await getAll("cards"))
      .filter(card => card.postText && card.status === "Valide")
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map(card => ({
        themeId: card.themeId, title: card.title, postText: card.postText, hashtags: card.hashtags || []
      }));
}

function postsTable(posts) {
  const rows = posts.map(post => `<tr>
    <td>${safe(post.themeLabel || themeName(post.themeId))}</td>
    <td>${safe(post.title || "")}</td>
    <td>${safe(post.postText || "")}</td>
    <td>${safe((post.hashtags || []).join(" "))}</td>
  </tr>`).join("");
  return posts.length ? `<div class="posts-preview-table-wrap surface">
      <table class="posts-preview-table">
        <caption class="visually-hidden">${safe(t("postsPreviewTitle"))}</caption>
        <thead><tr><th scope="col">${safe(t("theme"))}</th><th scope="col">${safe(t("subjectTitle"))}</th><th scope="col">${safe(t("postText"))}</th><th scope="col">${safe(t("hashtags"))}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>` : `<div class="surface empty-state"><div class="empty-icon">▤</div><strong>${safe(t("noApprovedPosts"))}</strong><p>${safe(t("noApprovedPostsText"))}</p></div>`;
}

async function renderPostsPreview() {
  const posts = await getAcceptedPosts();
  return `<div class="posts-preview-actions">
      <button class="secondary-button" data-action="navigate" data-view="cards">${safe(t("cards"))}</button>
      <button class="secondary-button" data-action="refresh-posts-preview">${safe(t("refreshPosts"))}</button>
    </div>
    ${postsTable(posts)}`;
}

async function renderBrief() {
  const posts = await getAcceptedPosts();
  return `<div class="posts-preview-actions">
      <button class="secondary-button" data-action="download-brief">${safe(t("downloadBrief"))}</button>
      <button class="secondary-button" data-action="refresh-posts-preview">${safe(t("refreshPosts"))}</button>
    </div>
    ${postsTable(posts)}`;
}

async function downloadServerFile(path) {
  const response = await apiRequest(path);
  const blob = await response.blob();
  const disposition = response.headers.get("Content-Disposition") || "";
  const encodedName = disposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  const plainName = disposition.match(/filename="([^"]+)"/i)?.[1];
  const name = encodedName ? decodeURIComponent(encodedName) : plainName || "content-ia-export";
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function renderCardDetail() {
  const card = await getById("cards", state.selectedCardId);
  if (!card) return `<div class="surface empty-state">${safe(t("notFound"))}</div>`;
  const submission = await getById("remontees", card.submissionId);
  const media = await mediaElement(submission?.mediaIds, "detail-hero");
  const locked = card.status === "Envoye";
  const disabled = locked ? "disabled" : "";
  return `<button class="text-button" data-action="navigate" data-view="cards">${icon("back")} ${safe(t("cards"))}</button>
    ${media}
    <div class="section-label">${themePill(card.themeId)} ${statusPill(card.status)}</div>
    ${locked ? `<div class="demo-banner">🔒 ${safe(t("sentLock"))}</div>` : ""}
    <div class="surface detail-card">
      <h2>${safe(t("original"))}</h2><p>${safe(submission?.note || "")}</p>
      <div class="feed-meta" style="margin-top:9px">${safe(submission?.authorName || "")} · ${safe(submission?.jobTitle || "")} · ${safe(submission?.entity || "")} · ${safe(submission?.location || "")} · ${submission ? safe(dateLabel(submission.createdAt)) : ""}</div>
    </div>
    <div class="surface detail-card"><h2>${safe(t("analysis"))}</h2><p>${safe(card.analysis)}</p>${card.demo || !card.aiProvider ? `<p style="margin-top:8px;color:#8a541d">${safe(t("aiUnavailable"))}</p>` : ""}</div>
    <div class="surface detail-card">
      <div class="field"><label for="card-idea">${safe(t("idea"))}</label><textarea id="card-idea" ${disabled}>${safe(card.idea)}</textarea></div>
      <div class="detail-inputs"><div class="field"><label for="card-format">${safe(t("format"))}</label><select id="card-format" ${disabled}>${CONTENT_FORMATS.map(format => `<option value="${safe(format)}" ${card.format === format ? "selected" : ""}>${safe(format)}</option>`).join("")}</select></div><div class="field"><label for="card-angle">${safe(t("angle"))}</label><input id="card-angle" value="${safe(card.angle)}" ${disabled}></div></div>
      <div class="field"><label for="card-theme">${safe(t("theme"))}</label><select id="card-theme" ${disabled}>${THEMES.map(theme => `<option value="${theme.id}" ${card.themeId === theme.id ? "selected" : ""}>${safe(themeName(theme.id))}</option>`).join("")}</select></div>
      <div class="field-hint">${safe(state.serverMode ? t("mediaOrigin") : t("createdOnDevice"))}</div>
    </div>
    <div class="surface detail-card">
      <h2>${safe(t("postText"))}</h2>
      ${!card.postText ? `<p class="field-hint">${safe(t("regenerate"))} pour créer le texte complet de cette ancienne card.</p>` : ""}
      <div class="field"><label for="card-title">${safe(t("subjectTitle"))}</label><input id="card-title" maxlength="120" value="${safe(card.title || "")}" ${disabled}></div>
      <div class="field"><label for="card-post-text">${safe(t("postText"))}</label><textarea id="card-post-text" maxlength="1200" ${disabled}>${safe(card.postText || "")}</textarea></div>
      <div class="field"><label for="card-hashtags">${safe(t("hashtags"))}</label><input id="card-hashtags" value="${safe((card.hashtags || []).join(" "))}" ${disabled}></div>
      <button class="secondary-button" data-action="copy-post" ${card.postText ? "" : "disabled"}>${safe(t("copyPost"))}</button>
    </div>
    ${!locked ? `<div class="detail-actions">
      ${state.serverMode && submission?.mediaIds?.length && ["AValider", "Invalide"].includes(card.status) ? `<button class="secondary-button" data-action="regenerate-card" data-id="${safe(card.submissionId)}">${safe(t("regenerate"))}</button>` : ""}
      <button class="secondary-button" data-action="save-card">${safe(t("save"))}</button>
      ${card.status === "AValider" || card.status === "Invalide" ? `<div class="button-row"><button class="primary-button" data-action="card-status" data-status="Valide">${safe(t("validate"))}</button><button class="danger-button" data-action="card-status" data-status="Invalide">${safe(t("invalidate"))}</button></div>` : ""}
    </div>` : ""}
  `;
}

async function renderSubmissionDetail() {
  const item = await getById("remontees", state.selectedSubmissionId);
  if (!item) return `<div class="surface empty-state">${safe(t("notFound"))}</div>`;
  const media = item.mediaIds?.length
    ? (await Promise.all(item.mediaIds.map(id => mediaElement([id], "detail-hero")))).join("")
    : mediaPlaceholder();
  const analysisLabel = item.analysisState === "Done" ? t("statusDone")
    : item.analysisState === "Failed" ? t("statusFailed")
      : item.analysisState === "InProgress" ? t("analysisInProgress")
        : t("statusPending");
  return `<button class="text-button" data-action="back-submission">${icon("back")} ${safe(t("backToList"))}</button>
    <div class="submission-media-list">${media}</div>
    <div class="section-label">${themePill(item.themeId)}<span class="status-pill">${safe(analysisLabel)}</span></div>
    ${item.analysisState === "Failed" && item.analysisError ? `<div class="analysis-error" role="alert">${safe(item.analysisError)}</div>` : ""}
    <div class="surface detail-card">
      <h2>${safe(t("original"))}</h2>
      <p>${safe(item.note || "")}</p>
      <div class="feed-meta" style="margin-top:10px">${safe(item.authorName)} · ${safe(item.jobTitle || "")}</div>
      <div class="feed-meta">${safe(item.entity)} · ${safe(item.location)} · ${safe(dateLabel(item.createdAt))}</div>
    </div>`;
}

async function renderKpis() {
  if (state.serverMode) {
    const response = await apiRequest(`/api/kpis?since=${encodeURIComponent(state.kpiPeriod)}`);
    const kpis = await response.json();
    const values = [
      [kpis.submissions, t("kpiRemontees"), t("noTarget"), null, false],
      [kpis.generatedCards, t("kpiCards"), `> ${kpis.targets.generatedCardsMonthly} / mois`, kpis.generatedCards > kpis.targets.generatedCardsMonthly, true],
    ];
    const periods = [["pilot", t("sinceStart")], ["month", state.lang === "fr" ? "Ce mois" : "This month"], ["30days", state.lang === "fr" ? "30 derniers jours" : "Last 30 days"]];
    return `<div class="filter-row">${periods.map(([period, label]) => `<button class="filter-chip ${state.kpiPeriod === period ? "active" : ""}" data-action="kpi-period" data-period="${period}">${safe(label)}</button>`).join("")}</div>
      <div class="surface settings-card" style="margin-bottom:13px"><div class="eyebrow">${safe(t("dashboardPhase"))}</div><p style="margin:8px 0 0;color:#6e6e73;font-size:12px">${safe(periods.find(([period]) => period === state.kpiPeriod)?.[1])} · ${kpis.pilotDays} ${state.lang === "fr" ? "jours" : "days"}</p></div>
      <div class="kpi-grid">${values.map(([value, label, target, reached, hasTarget]) => `<article class="surface kpi-card"><div class="kpi-card-top"><div><strong>${safe(value)}</strong><p>${safe(label)}</p></div><div style="display:grid;justify-items:end;gap:4px"><span class="target-pill ${hasTarget && !reached ? "not-met" : !hasTarget ? "no-target" : ""}">${hasTarget ? safe(reached ? t("reached") : t("notReached")) : safe(t("noTarget"))}</span>${hasTarget ? `<small class="field-hint">${safe(target)}</small>` : ""}</div></div></article>`).join("")}</div>`;
  }
  const [submissions, cards] = await Promise.all([getAll("remontees"), getAll("cards")]);
  const activeCards = cards.filter(card => !card.archived);
  const pilotStart = new Date(localStorage.getItem("cia-pilot-start") || new Date().toISOString().slice(0, 10));
  const days = Math.max(0, Math.floor((Date.now() - pilotStart.getTime()) / 86400000));
  const now = new Date();
  const monthlyCards = activeCards.filter(card => {
    const created = new Date(card.createdAt);
    return created.getFullYear() === now.getFullYear() && created.getMonth() === now.getMonth();
  });
  const values = [
    [submissions.length, t("kpiRemontees"), t("noTarget"), null, false],
    [activeCards.length, t("kpiCards"), "> 40 / mois", monthlyCards.length > 40, true]
  ];
  return `<div class="surface settings-card" style="margin-bottom:13px"><div class="eyebrow">${safe(t("dashboardPhase"))}</div><p style="margin:8px 0 0;color:#6e6e73;font-size:12px">${safe(t("sinceStart"))} · ${days} ${state.lang === "fr" ? "jours" : "days"}</p><p style="margin:6px 0 0;color:#9a6b27;font-size:10px">${safe(t("demoKpi"))}</p></div>
    <div class="kpi-grid">${values.map(([value, label, target, reached, hasTarget]) => `<article class="surface kpi-card"><div class="kpi-card-top"><div><strong>${safe(value)}</strong><p>${safe(label)}</p></div><div style="display:grid;justify-items:end;gap:4px"><span class="target-pill ${hasTarget && !reached ? "not-met" : !hasTarget ? "no-target" : ""}">${hasTarget ? safe(reached ? t("reached") : t("notReached")) : safe(t("noTarget"))}</span>${hasTarget ? `<small class="field-hint">${safe(target)}</small>` : ""}</div></div></article>`).join("")}</div>`;
}

async function renderSettings() {
  if (state.serverMode) {
    const settings = state.serverSettings || {};
    const providers = settings.providers || {};
    const isMarketing = state.currentUser?.role === "Marketing";
    let locations = [];
    let users = [];
    if (isMarketing) {
      const [locationsResponse, usersResponse] = await Promise.all([
        apiRequest("/api/locations"),
        apiRequest("/api/users")
      ]);
      locations = (await locationsResponse.json()).locations;
      users = (await usersResponse.json()).users;
    }
    return `<div class="settings-list">
      <section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("profile"))}</div>
        <div class="setting-line"><div>${safe(state.currentUser?.fullName || "")}<small>${safe(state.currentUser?.email || "")} · ${safe(state.currentUser?.role || "")}</small></div>
          <select id="language-select" aria-label="${safe(t("preferredLanguage"))}"><option value="fr" ${state.lang === "fr" ? "selected" : ""}>${safe(t("localeFr"))}</option><option value="en" ${state.lang === "en" ? "selected" : ""}>${safe(t("localeEn"))}</option></select>
        </div>
        <button class="danger-button" data-action="logout" style="margin-top:14px">${safe(t("logout"))}</button>
      </section>
      ${isMarketing ? `<section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("integrations"))}</div>
        <p class="field-hint">${safe(t("integrationsText"))}</p>
        <div class="setting-line"><div>Gemini API<small>${safe(providers.gemini?.configured ? t("apiKeyConfigured") : t("apiKeyMissing"))}</small></div><span class="status-pill">${safe(providers.gemini?.configured ? providers.gemini.model : t("statusFailed"))}</span></div>
        <div class="setting-line"><div>Claude API<small>${safe(providers.claude?.configured ? t("apiKeyConfigured") : t("apiKeyMissing"))}</small></div><span class="status-pill">${safe(providers.claude?.configured ? providers.claude.model : t("statusFailed"))}</span></div>
        <div class="field"><label for="ai-provider">${safe(t("provider"))}</label><select id="ai-provider"><option value="gemini" ${settings.aiProvider === "gemini" ? "selected" : ""}>Gemini</option><option value="claude" ${settings.aiProvider === "claude" ? "selected" : ""}>Claude</option></select></div>
        <div class="field"><label for="ai-model">${safe(t("aiModel"))}</label><input id="ai-model" value="${safe(settings.aiModel || "")}" maxlength="100"></div>
        <p class="field-hint">${safe(t("noSecretsInBrowser"))}</p>
        <button class="secondary-button" data-action="save-provider">${safe(t("saveProvider"))}</button>
      </section>` : ""}
      ${isMarketing ? `<section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("dashboardPhase"))}</div>
        <div class="setting-line"><label for="pilot-start">${safe(t("pilotStart"))}</label><input id="pilot-start" type="date" value="${safe(settings.pilotStartDate || "")}"></div>
      </section>` : ""}
      ${isMarketing ? `<section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("referenceData"))}</div>
        <div class="field"><label for="entity-name">${safe(t("entity"))}</label><input id="entity-name" maxlength="120" placeholder="${safe(state.lang === "fr" ? "Nom du domaine" : "Domain name")}"></div>
        <button class="secondary-button" data-action="add-entity">${safe(t("addReference"))}</button>
        <div class="field" style="margin-top:16px"><label for="location-entity">${safe(t("entity"))}</label><select id="location-entity">${state.entities.map(entity => `<option value="${safe(entity.id)}">${safe(entity.name)}</option>`).join("")}</select></div>
        <div class="field"><label for="location-name">${safe(t("location"))}</label><input id="location-name" maxlength="120" placeholder="${safe(state.lang === "fr" ? "Nom de la localisation" : "Location name")}"></div>
        <div class="field"><label for="location-type">${safe(state.lang === "fr" ? "Type" : "Type")}</label><select id="location-type">${["Verger", "Station", "Serre", "Bureau", "Autre"].map(type => `<option value="${safe(type)}">${safe(type)}</option>`).join("")}</select></div>
        <button class="secondary-button" data-action="add-location">${safe(t("addReference"))}</button>
        <p class="field-hint">${safe(locations.map(location => location.name).join(" · "))}</p>
      </section>` : ""}
      ${isMarketing ? `<section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("userManagement"))}</div>
        <div class="field"><label for="marketing-user-name">${safe(t("name"))}</label><input id="marketing-user-name" maxlength="120"></div>
        <div class="field"><label for="marketing-user-email">Microsoft email</label><input id="marketing-user-email" type="email" maxlength="200"></div>
        <div class="field"><label for="marketing-user-job">${safe(t("job"))}</label><input id="marketing-user-job" maxlength="120"></div>
        <button class="secondary-button" data-action="add-marketing-user">${safe(t("addReference"))}</button>
        <p class="field-hint">${safe(users.filter(user => user.role === "Marketing").map(user => `${user.fullName} · ${user.email}`).join("\n"))}</p>
      </section>` : ""}
      <section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("installTitle"))}</div>
        <p class="field-hint">${safe(t("installAndroid"))}</p><p class="field-hint">${safe(t("installApple"))}</p>
        <button class="secondary-button" data-action="install">${safe(t("installTitle"))}</button>
      </section>
    </div>`;
  }
  return `<div class="settings-list">
    <section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("profile"))}</div>
      <div class="setting-line"><div>${safe(t("preferredLanguage"))}<small>${safe(state.lang === "fr" ? t("localeFr") : t("localeEn"))}</small></div>
        <select id="language-select" aria-label="${safe(t("preferredLanguage"))}"><option value="fr" ${state.lang === "fr" ? "selected" : ""}>${safe(t("localeFr"))}</option><option value="en" ${state.lang === "en" ? "selected" : ""}>${safe(t("localeEn"))}</option></select>
      </div>
    </section>
    <section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("integrations"))}</div>
      <p class="field-hint">${safe(t("integrationsText"))}</p>
      <div class="setting-line"><div>Microsoft Entra ID<small>${safe(t("statusFailed"))}</small></div><span class="status-pill">${safe(t("demoLabel"))}</span></div>
      <div class="setting-line"><div>Claude API<small>${safe(t("aiUnavailable"))}</small></div><span class="status-pill">${safe(t("demoLabel"))}</span></div>
    </section>
    <section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("dashboardPhase"))}</div>
      <div class="setting-line"><label for="pilot-start">${safe(t("pilotStart"))}</label><input id="pilot-start" type="date" value="${safe((localStorage.getItem("cia-pilot-start") || new Date().toISOString()).slice(0, 10))}"></div>
    </section>
    <section class="surface settings-card"><div class="section-label" style="margin-top:0">${safe(t("installTitle"))}</div>
      <p class="field-hint">${safe(t("installAndroid"))}</p><p class="field-hint">${safe(t("installApple"))}</p>
      <button class="secondary-button" data-action="install">${safe(t("installTitle"))}</button>
    </section>
    <button class="text-button" data-action="reset-demo">${safe(state.lang === "fr" ? "Effacer les données de démonstration" : "Clear demo data")}</button>
  </div>`;
}

async function renderSuccess() {
  const item = await getById("remontees", state.activeSubmissionId);
  const media = item ? await mediaElement(item.mediaIds, "detail-hero") : "";
  return `<div class="surface detail-card" style="text-align:center;padding:22px">
    <div class="success-mark">✓</div><h2 style="font-size:20px">${safe(t("successTitle"))}</h2><p>${safe(t("successText"))}</p>
    ${media}<p style="margin-top:12px">${safe(item?.note || "")}</p>${item ? themePill(item.themeId) : ""}
    <div class="progress-steps"><div class="progress-step done">●<br>${safe(t("sent"))}</div><div class="progress-step done">●<br>${safe(t("centralized"))}</div><div class="progress-step">○<br>${safe(t("aiStep"))}</div></div>
    <p class="field-hint">${safe(state.uploadQueues.has(`upload-${state.activeSubmissionId}`) ? `${t("uploading")}: ${state.uploadProgress || t("retryUpload")}` : t("processing"))}</p>
    ${state.uploadQueues.has(`upload-${state.activeSubmissionId}`) ? `<button class="secondary-button" data-action="retry-upload" data-id="upload-${safe(state.activeSubmissionId)}">${safe(t("retryUpload"))}</button>` : ""}
    <div class="detail-actions"><button class="primary-button" data-action="navigate" data-view="capture">${safe(t("another"))}</button><button class="secondary-button" data-action="navigate" data-view="${state.role === "marketing" ? "feed" : "mine"}">${safe(state.role === "marketing" ? t("backFeed") : t("mySubmissions"))}</button></div>
  </div>`;
}

async function renderWelcome() {
  return `<main class="welcome"><div class="welcome-hero"><h1>Content IA</h1><p>${safe(t("welcomeTagline"))}</p></div>
    <div class="welcome-content"><div class="welcome-brand"><div class="brand-mark">${icon("sprout")}</div><div><strong>${safe(t("brand"))}</strong><span>Content IA · ${safe(t("demo"))}</span></div></div>
      <p class="page-subtitle">${safe(t("welcomeIntro"))}</p>
      <div class="welcome-role-buttons" aria-label="${safe(t("demoRole"))}">
        <button class="welcome-role-button terrain" type="button" data-action="enter-role" data-role="terrain" data-profile="terrain">
          <span class="role-icon">🌱</span>
          <span><strong>${safe(t("switchTerrain"))}</strong><small>${state.lang === "fr" ? "Accéder à la page terrain" : "Open the field team page"}</small></span>
        </button>
        <button class="welcome-role-button marketing" type="button" data-action="enter-role" data-role="marketing" data-profile="benameur-nada">
          <span class="role-icon">📣</span>
          <span><strong>Benameur Nada</strong><small>${state.lang === "fr" ? "Profil Marketing · Microsoft" : "Marketing profile · Microsoft"}</small></span>
        </button>
        <button class="welcome-role-button marketing" type="button" data-action="enter-role" data-role="marketing" data-profile="kenza-ouali">
          <span class="role-icon">📣</span>
          <span><strong>Kenza Ouali</strong><small>${state.lang === "fr" ? "Profil Marketing · Microsoft" : "Marketing profile · Microsoft"}</small></span>
        </button>
      </div>
      <p class="welcome-note">${safe(t("signInNote"))}<br>${safe(t("integrationsText"))}</p>
      <button class="link-button" data-action="toggle-language">${safe(state.lang === "fr" ? t("localeEn") : t("localeFr"))}</button>
    </div>
  </main>`;
}

async function connectToLocalServer(profile = "") {
  const profiles = {
    "benameur-nada": { email: "benameur.nada@localhost.invalid", fullName: "Benameur Nada", jobTitle: "Marketing" },
    "kenza-ouali": { email: "kenza.ouali@localhost.invalid", fullName: "Kenza Ouali", jobTitle: "Marketing" },
    terrain: { email: "terrain@localhost.invalid", fullName: state.lang === "fr" ? "Utilisateur terrain" : "Field team", jobTitle: state.lang === "fr" ? "Équipe terrain" : "Field team" }
  };
  const selected = profiles[profile] || profiles[state.role === "marketing" ? "benameur-nada" : "terrain"];
  const response = await apiRequest("/api/dev/session", {
    method: "POST",
    body: {
      role: state.role === "marketing" ? "Marketing" : "Terrain",
      email: selected.email,
      fullName: selected.fullName,
      jobTitle: selected.jobTitle
    }
  });
  const session = await response.json();
  state.authenticated = true;
  state.serverMode = true;
  state.csrfToken = session.csrfToken;
  state.currentUser = session.user;
  state.role = session.user.role === "Marketing" ? "marketing" : "terrain";
  localStorage.setItem("cia-role", state.role);
  state.view = homeViewForRole(state.role);
  const [themeResponse, entityResponse] = await Promise.all([
    apiRequest("/api/themes"), apiRequest("/api/entities")
  ]);
  state.themes = (await themeResponse.json()).themes;
  state.entities = (await entityResponse.json()).entities;
  state.serverSettings = null;
  if (state.currentUser.role === "Marketing") {
    const settingResponse = await apiRequest("/api/settings");
    state.serverSettings = (await settingResponse.json()).settings;
  }
  await resumeSavedUploads();
  await render();
}

async function render() {
  if (!database) return;
  if (!state.authenticated || state.view === "welcome") {
    app.innerHTML = await renderWelcome();
    return;
  }
  const page = state.view === "feed" ? await renderFeed()
    : state.view === "capture" ? await renderCapture()
      : state.view === "mine" ? await renderFeed(true)
        : state.view === "cards" ? await renderCards()
          : state.view === "posts-preview" ? await renderPostsPreview()
          : state.view === "card" ? await renderCardDetail()
            : state.view === "submission" ? await renderSubmissionDetail()
              : state.view === "brief" ? await renderBrief()
                : state.view === "kpis" ? await renderKpis()
                : state.view === "settings" ? await renderSettings()
                  : state.view === "success" ? await renderSuccess()
                    : await renderFeed();
  app.innerHTML = `<div class="app-shell">${headerMarkup()}${demoBanner()}<main>${page}</main></div>${navigationMarkup()}`;
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastElement.classList.remove("show"), 2600);
}

function navigate(view) {
  if (view === "cards" || view === "posts-preview" || view === "brief" || view === "kpis") {
    if (state.role !== "marketing") {
      showToast(t("approvalNeeded"));
      return;
    }
  }
  state.view = view;
  render();
}

async function saveCapture(form) {
  const entityId = form.querySelector("#entity").value;
  const locationId = form.querySelector("#location").value;
  const themeId = pendingFiles.themeId;
  const fullName = form.querySelector("#author-name").value.trim();
  const jobTitle = form.querySelector("#job-title").value.trim();
  const note = form.querySelector("#field-note").value.trim();
  if (!fullName || !jobTitle || !entityId || !locationId || !themeId || !note) {
    showToast(state.lang === "fr" ? "Complétez les champs obligatoires." : "Complete all required fields.");
    return;
  }
  const profileResponse = await apiRequest("/api/session/profile", {
    method: "PUT",
    body: { fullName, jobTitle }
  });
  state.currentUser = (await profileResponse.json()).user;
  const files = pendingFiles.map(item => ({ blob: item.file, analysisBlob: item.analysisBlob, type: item.type, name: item.name }));
  const response = await apiRequest("/api/remontees", {
    method: "POST",
    body: {
      entityId, locationId, themeId,
      note,
      citeAuthor: form.querySelector("#cite-author").checked,
      media: files.map(file => ({ name: file.name, type: file.blob.type || (file.type === "video" ? "video/mp4" : "image/jpeg"), size: file.blob.size }))
    }
  });
  const { remontee } = await response.json();
  const queue = {
    id: `upload-${remontee.id}`, remonteeId: remontee.id,
    files: files.map(file => ({
      blob: file.blob, type: file.type, name: file.name,
      analysisBlob: file.analysisBlob || null,
      analysisCompleted: !file.analysisBlob,
      contentType: file.blob.type || (file.type === "video" ? "video/mp4" : "image/jpeg"),
      size: file.blob.size, uploadUrl: "", completed: false
    })),
    note: remontee.note, themeId: remontee.themeId, createdAt: remontee.createdAt
  };
  await put("media", queue);
  state.activeSubmissionId = remontee.id;
  localStorage.setItem("cia-last-entity", entityId);
  pendingFiles.splice(0, pendingFiles.length);
  pendingFiles.themeId = null;
  pendingFiles.fullName = null;
  pendingFiles.jobTitle = null;
  pendingFiles.citeAuthor = false;
  localStorage.removeItem("cia-prefill-note");
  history.replaceState({}, "", location.pathname);
  state.view = "success";
  state.uploadQueues.add(queue.id);
  state.pendingUploads = state.uploadQueues.size;
  processUploadQueue(queue);
  showToast(t("toastSubmitted"));
  await render();
}

async function compressPhotoForAnalysis(file) {
  if (!file.type.startsWith("image/") || file.size <= 1024 * 1024) return null;
  try {
    if (typeof createImageBitmap !== "function") throw new Error("Image decoding is unavailable.");
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const compressed = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!compressed) throw new Error("The browser could not compress this photo.");
    return compressed.size < file.size ? compressed : null;
  } catch (error) {
    console.warn("Photo compression failed; the original will be analyzed.", error);
    showToast(t("compressionFallback"));
    return null;
  }
}

function encodeUploadMetadata(values) {
  return Object.entries(values).map(([key, value]) => `${key} ${btoa(unescape(encodeURIComponent(String(value))))}`).join(",");
}

async function uploadRequest(path, { method = "GET", headers = {}, body } = {}) {
  const requestHeaders = new Headers(headers);
  if (state.csrfToken && !["GET", "HEAD"].includes(method)) requestHeaders.set("X-CSRF-Token", state.csrfToken);
  return fetchWithCsrfRefresh(path, { method, headers: requestHeaders, body });
}

async function updateStoredUploadQueue(queue) {
  await put("media", queue);
  state.uploadQueues.add(queue.id);
  state.pendingUploads = state.uploadQueues.size;
}

async function processUploadQueue(queue) {
  if (!state.authenticated || processingUploadQueues.has(queue.id)) return;
  processingUploadQueues.add(queue.id);
  await updateStoredUploadQueue(queue);
  try {
    for (const file of queue.files) {
      if (!file.completed) {
        if (!file.blob || !Number.isSafeInteger(file.size) || file.size < 1) {
          throw new Error(state.lang === "fr" ? "Le fichier en attente est vide ou indisponible." : "The queued file is empty or unavailable.");
        }
        if (!file.uploadUrl) {
          const response = await uploadRequest("/api/uploads", {
            method: "POST",
            headers: {
              "Tus-Resumable": "1.0.0",
              "Upload-Length": String(file.size),
              "Upload-Metadata": encodeUploadMetadata({
                filename: file.name,
                contentType: file.contentType,
                type: file.type === "video" ? "Video" : "Photo",
                remonteeId: queue.remonteeId,
                analysisExpected: file.analysisBlob ? "1" : ""
              })
            }
          });
          if (response.status !== 201) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.message || `Tus ${response.status}`);
          }
          const locationHeader = response.headers.get("Location");
          if (!locationHeader || !locationHeader.startsWith("/api/uploads/")) {
            throw new Error(state.lang === "fr" ? "L’adresse de reprise de l’envoi est invalide." : "The upload resume address is invalid.");
          }
          file.uploadUrl = locationHeader;
          file.mediaId = response.headers.get("Upload-Media-Id");
          await updateStoredUploadQueue(queue);
        }
        let completed = false;
        let attempts = 0;
        while (!completed) {
          try {
            const head = await uploadRequest(file.uploadUrl, { method: "HEAD", headers: { "Tus-Resumable": "1.0.0" } });
            if (!head.ok) {
              const error = await head.json().catch(() => ({}));
              throw new Error(error.message || `Tus HEAD ${head.status}`);
            }
            const offset = Number(head.headers.get("Upload-Offset"));
            if (!Number.isSafeInteger(offset) || offset < 0 || offset > file.size) {
              throw new Error(state.lang === "fr" ? "Le serveur a renvoyé une position d’envoi invalide." : "The server returned an invalid upload offset.");
            }
            if (offset === file.size) {
              completed = true;
              break;
            }
            const end = Math.min(file.size, offset + 5 * 1024 * 1024);
            const patch = await uploadRequest(file.uploadUrl, {
              method: "PATCH",
              headers: { "Tus-Resumable": "1.0.0", "Upload-Offset": String(offset), "Content-Type": "application/offset+octet-stream" },
              body: file.blob.slice(offset, end, "application/offset+octet-stream")
            });
            if (patch.status !== 204) {
              const error = await patch.json().catch(() => ({}));
              throw new Error(error.message || `Tus PATCH ${patch.status}`);
            }
            attempts = 0;
            state.uploadProgress = `${file.name} · ${Math.round(end / file.size * 100)}%`;
            if (state.view !== "capture") render();
          } catch (error) {
            attempts += 1;
            if (attempts >= 5 || !navigator.onLine) throw error;
            await new Promise(resolve => setTimeout(resolve, Math.min(15000, 700 * (2 ** attempts))));
          }
        }
        file.completed = true;
        await updateStoredUploadQueue(queue);
      }
      if (file.analysisBlob && file.mediaId && !file.analysisCompleted) {
        const response = await uploadRequest(`/api/media/${encodeURIComponent(file.mediaId)}/analysis`, {
          method: "PUT",
          headers: { "Content-Type": "image/jpeg" },
          body: file.analysisBlob
        });
        if (!response.ok) {
          const error = await response.json().catch(() => ({}));
          throw new Error(error.message || `Analysis image ${response.status}`);
        }
        file.analysisCompleted = true;
        await updateStoredUploadQueue(queue);
      }
    }
    await removeFromStore("media", queue.id);
    state.uploadQueues.delete(queue.id);
    state.pendingUploads = state.uploadQueues.size;
    state.uploadProgress = "";
    showToast(state.lang === "fr" ? "Tous les médias ont été téléversés ; l’analyse commence." : "All media uploaded; analysis is starting.");
  } catch (error) {
    state.uploadProgress = "";
    state.uploadError = error.message;
    showToast(`${t("uploading")} · ${error.message}`);
    console.error("Media upload paused; it can be resumed later.", error);
  } finally {
    processingUploadQueues.delete(queue.id);
    await render();
  }
}

async function resumeSavedUploads() {
  for (const queue of await getAll("media")) {
    if (!queue?.id?.startsWith("upload-") || !queue.remonteeId || !Array.isArray(queue.files)) continue;
    state.uploadQueues.add(queue.id);
    processUploadQueue(queue);
  }
  state.pendingUploads = state.uploadQueues.size;
}

async function createDemoCard(submissionId) {
  await apiRequest(`/api/remontees/${encodeURIComponent(submissionId)}/analyze`, { method: "POST", body: {} });
  state.view = "feed";
  showToast(t("analysisInProgress"));
  render();
}

function showConfirm(onConfirm, titleKey = "confirmTitle", textKey = "confirmText") {
  const wrapper = document.createElement("div");
  wrapper.className = "modal-backdrop";
  wrapper.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <h2 id="modal-title">${safe(t(titleKey))}</h2><p>${safe(t(textKey))}</p>
    <div class="button-row"><button class="secondary-button" data-modal="cancel">${safe(t("cancel"))}</button><button class="primary-button" data-modal="confirm">${safe(t("confirm"))}</button></div>
  </section>`;
  wrapper.addEventListener("click", event => {
    if (event.target === wrapper || event.target.closest('[data-modal="cancel"]')) wrapper.remove();
    if (event.target.closest('[data-modal="confirm"]')) {
      wrapper.remove();
      onConfirm();
    }
  });
  document.body.append(wrapper);
  wrapper.querySelector('[data-modal="cancel"]').focus();
}

app.addEventListener("click", async event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  try {
  const action = button.dataset.action;
  if (action === "navigate") navigate(button.dataset.view);
  else if (action === "enter-role") {
    state.role = button.dataset.role === "marketing" ? "marketing" : "terrain";
    localStorage.setItem("cia-role", state.role);
    try {
      await connectToLocalServer(button.dataset.profile);
      localStorage.setItem("cia-started", "1");
    } catch (error) {
      state.authenticated = false;
      state.currentUser = null;
      state.csrfToken = "";
      state.view = "welcome";
      showToast(error.message || t("aiError"));
      console.error("Local server sign-in failed.", error);
    }
  }
  else if (action === "start-demo") {
    try {
      await connectToLocalServer();
      localStorage.setItem("cia-started", "1");
    } catch (error) {
      state.authenticated = false;
      state.currentUser = null;
      state.csrfToken = "";
      state.view = "welcome";
      showToast(error.message || t("aiError"));
      console.error("Local server sign-in failed.", error);
    }
  }
  else if (action === "logout") {
    showConfirm(async () => {
      try {
        await apiRequest("/api/session/logout", { method: "POST" });
        state.authenticated = false;
        state.serverMode = false;
        state.currentUser = null;
        state.csrfToken = "";
        state.serverSettings = null;
        state.view = "welcome";
        localStorage.removeItem("cia-started");
        await render();
        showToast(t("logoutSuccess"));
      } catch (error) {
        showToast(error.message || t("aiError"));
        console.error("Local server logout failed.", error);
      }
    }, "logoutConfirmTitle", "logoutConfirmText");
  }
  else if (action === "toggle-language") { state.lang = state.lang === "fr" ? "en" : "fr"; localStorage.setItem("cia-lang", state.lang); render(); }
  else if (action === "pick-photo") document.querySelector("#photo-input").click();
  else if (action === "pick-video") document.querySelector("#video-input").click();
  else if (action === "select-theme") {
    pendingFiles.themeId = button.dataset.theme;
    document.querySelectorAll(".theme-choice").forEach(choice => {
      choice.classList.toggle("selected", choice.dataset.theme === pendingFiles.themeId);
    });
  }
  else if (action === "remove-file") {
    pendingFiles.splice(Number(button.dataset.index), 1);
    render();
  }
  else if (action === "open-submission") {
    state.selectedSubmissionId = button.dataset.id;
    state.submissionReturnView = state.view === "mine" ? "mine" : "feed";
    state.view = "submission";
    render();
  }
  else if (action === "back-submission") {
    state.view = state.submissionReturnView;
    render();
  }
  else if (action === "theme-filter") { state.themeFilter = button.dataset.theme; render(); }
  else if (action === "status-filter") { state.statusFilter = button.dataset.status; render(); }
  else if (action === "create-card") await createDemoCard(button.dataset.id);
  else if (action === "open-card") { state.selectedCardId = button.dataset.id; state.view = "card"; render(); }
  else if (action === "refresh-posts-preview") await render();
  else if (action === "download-brief") await downloadServerFile("/api/exports/posts.xlsx");
  else if (action === "copy-post") {
    const card = await getById("cards", state.selectedCardId);
    if (!card?.postText) throw new Error(t("copyFailed"));
    if (!navigator.clipboard?.writeText) throw new Error(t("copyFailed"));
    const copied = [card.title, card.postText, (card.hashtags || []).join(" ")].filter(Boolean).join("\n\n");
    await navigator.clipboard.writeText(copied);
    showToast(t("copiedPost"));
  }
  else if (action === "regenerate-card") await createDemoCard(button.dataset.id);
  else if (action === "save-card") {
    const card = await getById("cards", state.selectedCardId);
    if (!card || card.status === "Envoye") return;
    card.title = document.querySelector("#card-title").value.trim();
    card.idea = document.querySelector("#card-idea").value.trim();
    card.format = document.querySelector("#card-format").value.trim();
    card.angle = document.querySelector("#card-angle").value.trim();
    card.themeId = document.querySelector("#card-theme").value;
    card.postText = document.querySelector("#card-post-text").value.trim();
    card.hashtags = document.querySelector("#card-hashtags").value.split(/[\s,]+/).filter(Boolean);
    if (card.title && ([...card.title].length < 5 || [...card.title].length > 120 || /#|\p{Extended_Pictographic}/u.test(card.title))) {
      showToast(state.lang === "fr" ? "Le titre du sujet doit faire 5 à 120 caractères sans hashtag ni emoji." : "The subject title must be 5–120 characters with no hashtags or emojis.");
      return;
    }
    if ([...card.postText].length < 600 || [...card.postText].length > 1200 || card.hashtags.length < 3 || card.hashtags.length > 5) {
      showToast(state.lang === "fr" ? "Le post doit faire 600 à 1 200 caractères et contenir 3 à 5 hashtags." : "The post must be 600–1,200 characters and have 3–5 hashtags.");
      return;
    }
    card.editedAt = new Date().toISOString();
    await put("cards", card);
    showToast(t("toastSaved"));
    render();
  }
  else if (action === "card-status") {
    const card = await getById("cards", state.selectedCardId);
    if (!card || card.status === "Envoye") return;
    card.status = button.dataset.status;
    card.validatedAt = card.status === "Valide" ? new Date().toISOString() : null;
    await put("cards", card);
    showToast(t(card.status === "Valide" ? "toastValidated" : "toastRejected"));
    render();
  }
  else if (action === "retry-upload") {
    const queue = await storeRequest("media", "readonly", objectStore => objectStore.get(button.dataset.id));
    if (queue) processUploadQueue(queue);
  }
  else if (action === "kpi-period") {
    state.kpiPeriod = button.dataset.period;
    await render();
  }
  else if (action === "save-provider") {
    const response = await apiRequest("/api/settings", {
      method: "PUT",
      body: { aiProvider: document.querySelector("#ai-provider").value, aiModel: document.querySelector("#ai-model").value.trim() }
    });
    state.serverSettings = (await response.json()).settings;
    showToast(t("providerSaved"));
    render();
  }
  else if (action === "add-entity") {
    const name = document.querySelector("#entity-name").value.trim();
    if (!name) return;
    const response = await apiRequest("/api/entities", { method: "POST", body: { name } });
    const { entity } = await response.json();
    state.entities.push(entity);
    showToast(state.lang === "fr" ? "Entité ajoutée." : "Entity added.");
    render();
  }
  else if (action === "add-capture-entity") {
    const name = document.querySelector("#capture-new-entity").value.trim();
    if (!name) return;
    const response = await apiRequest("/api/entities", { method: "POST", body: { name } });
    const { entity } = await response.json();
    state.entities.push(entity);
    const entitySelect = document.querySelector("#entity");
    entitySelect.innerHTML = `<option value="">${safe(t("selectEntity"))}</option>${state.entities.map(item => `<option value="${safe(item.id)}">${safe(item.name)}</option>`).join("")}<option value="__add_entity">${state.lang === "fr" ? "+ Ajouter un domaine" : "+ Add a domain"}</option>`;
    entitySelect.value = entity.id;
    localStorage.setItem("cia-last-entity", entity.id);
    document.querySelector("#capture-new-entity-group")?.remove();
    const locationSelect = document.querySelector("#location");
    locationSelect.disabled = false;
    locationSelect.innerHTML = `<option value="">${safe(t("selectLocation"))}</option><option value="__add_location">${state.lang === "fr" ? "+ Ajouter une localisation" : "+ Add a location"}</option>`;
    showToast(state.lang === "fr" ? "Domaine ajouté." : "Domain added.");
  }
  else if (action === "add-location") {
    const entityId = document.querySelector("#location-entity").value;
    const name = document.querySelector("#location-name").value.trim();
    const type = document.querySelector("#location-type").value;
    if (!entityId || !name) return;
    await apiRequest("/api/locations", { method: "POST", body: { entityId, name, type } });
    showToast(state.lang === "fr" ? "Localisation ajoutée." : "Location added.");
    render();
  }
  else if (action === "add-capture-location") {
    const entityId = document.querySelector("#entity").value;
    const name = document.querySelector("#capture-new-location").value.trim();
    const type = document.querySelector("#capture-location-type").value;
    if (!entityId || !name) return;
    const response = await apiRequest("/api/locations", { method: "POST", body: { entityId, name, type } });
    const { location } = await response.json();
    const locationSelect = document.querySelector("#location");
    const option = document.createElement("option");
    option.value = location.id;
    option.textContent = location.name;
    locationSelect.insertBefore(option, locationSelect.querySelector('[value="__add_location"]'));
    locationSelect.value = location.id;
    document.querySelector("#capture-new-location-group")?.remove();
    showToast(state.lang === "fr" ? "Localisation ajoutée." : "Location added.");
  }
  else if (action === "add-marketing-user") {
    const fullName = document.querySelector("#marketing-user-name").value.trim();
    const email = document.querySelector("#marketing-user-email").value.trim();
    const jobTitle = document.querySelector("#marketing-user-job").value.trim();
    if (!fullName || !email || !jobTitle) return;
    await apiRequest("/api/users", { method: "POST", body: { fullName, email, jobTitle, role: "Marketing" } });
    showToast(state.lang === "fr" ? "Utilisateur Marketing ajouté." : "Marketing user added.");
    render();
  }
  else if (action === "install") {
    if (state.installPrompt) {
      await state.installPrompt.prompt();
      state.installPrompt = null;
    } else showToast(t("toastInstall"));
  }
  else if (action === "reset-demo") showConfirm(async () => {
    for (const name of ["remontees", "cards", "media", "shared"]) {
      await storeRequest(name, "readwrite", store => store.clear());
    }
    for (const key of ["cia-prefill-note", "cia-shared-text"]) localStorage.removeItem(key);
    await seedData();
    state.view = "feed";
    showToast(state.lang === "fr" ? "Données de démonstration réinitialisées." : "Demo data reset.");
    render();
  }, "resetConfirmTitle", "resetConfirmText");
  } catch (error) {
    showToast(error.message || t("aiError"));
    console.error("The requested action failed.", error);
  }
}, "resetConfirmTitle", "resetConfirmText");

app.addEventListener("submit", async event => {
  if (event.target.id !== "capture-form") return;
  event.preventDefault();
  try {
    await saveCapture(event.target);
  } catch (error) {
    showToast(error.message || t("aiError"));
    console.error("The field update could not be saved.", error);
  }
});

app.addEventListener("input", event => {
  if (event.target.id === "author-name") pendingFiles.fullName = event.target.value;
  else if (event.target.id === "job-title") pendingFiles.jobTitle = event.target.value;
});

document.addEventListener("change", async event => {
  if (event.target.id === "entity") {
    if (event.target.value === "__add_entity") {
      const field = event.target.closest(".field");
      field.querySelector("#capture-new-entity-group")?.remove();
      event.target.insertAdjacentHTML("afterend", `<div id="capture-new-entity-group" class="field" style="margin-top:10px"><label for="capture-new-entity">${state.lang === "fr" ? "Nom du nouveau domaine" : "New domain name"}</label><input id="capture-new-entity" maxlength="120"><button type="button" class="secondary-button" data-action="add-capture-entity" style="margin-top:8px">${state.lang === "fr" ? "Ajouter le domaine" : "Add domain"}</button></div>`);
    } else {
      event.target.closest(".field").querySelector("#capture-new-entity-group")?.remove();
      localStorage.setItem("cia-last-entity", event.target.value);
      await render();
    }
  } else if (event.target.id === "location") {
    const field = event.target.closest(".field");
    if (event.target.value === "__add_location") {
      field.querySelector("#capture-new-location-group")?.remove();
      event.target.insertAdjacentHTML("afterend", `<div id="capture-new-location-group" class="field" style="margin-top:10px"><label for="capture-new-location">${state.lang === "fr" ? "Nom de la nouvelle localisation" : "New location name"}</label><input id="capture-new-location" maxlength="120"><label for="capture-location-type">${state.lang === "fr" ? "Type" : "Type"}</label><select id="capture-location-type">${["Verger", "Station", "Serre", "Bureau", "Autre"].map(type => `<option value="${safe(type)}">${safe(type)}</option>`).join("")}</select><button type="button" class="secondary-button" data-action="add-capture-location" style="margin-top:8px">${state.lang === "fr" ? "Ajouter la localisation" : "Add location"}</button></div>`);
    } else {
      field.querySelector("#capture-new-location-group")?.remove();
    }
  } else if (event.target.id === "pilot-start") {
    if (state.serverMode) {
      try {
        const response = await apiRequest("/api/settings", { method: "PUT", body: { pilotStartDate: event.target.value } });
        state.serverSettings = (await response.json()).settings;
        showToast(t("toastSaved"));
      } catch (error) {
        showToast(error.message || t("aiError"));
      }
    } else {
      localStorage.setItem("cia-pilot-start", event.target.value);
      showToast(t("toastSaved"));
    }
  } else if (event.target.id === "language-select") {
    state.lang = event.target.value;
    localStorage.setItem("cia-lang", state.lang);
    if (state.serverMode) {
      try {
        const response = await apiRequest("/api/session/profile", { method: "PUT", body: { preferredLanguage: state.lang } });
        state.currentUser = (await response.json()).user;
      } catch (error) {
        showToast(error.message || t("aiError"));
      }
    }
    showToast(t("savedLanguage"));
    render();
  } else if (event.target.id === "cite-author") {
    pendingFiles.citeAuthor = event.target.checked;
  } else if (event.target.id === "photo-input" || event.target.id === "video-input") {
    const type = event.target.id === "photo-input" ? "photo" : "video";
    for (const file of event.target.files || []) {
      const analysisBlob = type === "photo" ? await compressPhotoForAnalysis(file) : null;
      pendingFiles.push({ file, type, name: file.name, analysisBlob });
    }
    event.target.value = "";
    render();
  }
});

async function consumeSharedFiles() {
  const entries = await getAll("shared");
  for (const entry of entries) {
    if (entry.id === "shared-note") {
      localStorage.setItem("cia-prefill-note", entry.text || "");
    } else if (entry.blob) {
      const type = entry.type === "video" ? "video" : "photo";
      const analysisBlob = type === "photo" ? await compressPhotoForAnalysis(entry.blob) : null;
      pendingFiles.push({ file: entry.blob, type, name: entry.name, analysisBlob });
    }
    await removeFromStore("shared", entry.id);
  }
  if (pendingFiles.length) {
    state.view = "capture";
    history.replaceState({}, "", location.pathname);
  }
}

async function init() {
  try {
    database = await openDatabase();
    await seedData();
    if (!localStorage.getItem("cia-pilot-start")) {
      localStorage.setItem("cia-pilot-start", new Date().toISOString().slice(0, 10));
    }
    await consumeSharedFiles();
    const response = await fetch("/api/session", { credentials: "same-origin", cache: "no-store" });
    if (!response.ok) throw new Error(`Impossible de vérifier la session serveur (${response.status}).`);
    const session = await response.json();
    if (session.authenticated) {
      state.authenticated = true;
      state.serverMode = true;
      state.csrfToken = session.csrfToken;
      state.currentUser = session.user;
      state.role = session.user.role === "Marketing" ? "marketing" : "terrain";
      const [themeResponse, entityResponse] = await Promise.all([
        apiRequest("/api/themes"), apiRequest("/api/entities")
      ]);
      state.themes = (await themeResponse.json()).themes;
      state.entities = (await entityResponse.json()).entities;
      if (state.currentUser.role === "Marketing") {
        const settingResponse = await apiRequest("/api/settings");
        state.serverSettings = (await settingResponse.json()).settings;
      }
      state.view = homeViewForRole(state.role);
      await resumeSavedUploads();
    } else if (localStorage.getItem("cia-started") === "1") {
      state.view = state.view === "welcome" ? homeViewForRole(state.role) : state.view;
    }
    await render();
  } catch (error) {
    console.error("Content IA startup failed.", error);
    const message = error instanceof Error ? error.message : String(error);
    const guidance = state.lang === "fr"
      ? "Vérifiez le serveur local et le stockage du navigateur, puis rechargez l’application."
      : "Check the local server and browser storage, then reload the app.";
    app.innerHTML = `<main class="welcome"><div class="surface detail-card"><h1>Content IA</h1><p>${safe(guidance)}</p><p>${safe(message)}</p></div></main>`;
  }
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  state.installPrompt = event;
});

window.addEventListener("appinstalled", () => {
  state.installPrompt = null;
  showToast(state.lang === "fr" ? "Content IA est installée." : "Content IA is installed.");
});

window.addEventListener("online", () => {
  if (state.authenticated) {
    resumeSavedUploads().catch(error => {
      showToast(error.message || t("aiError"));
      console.error("Saved media uploads could not be resumed after reconnecting.", error);
    });
  }
});

let marketingRefreshInProgress = false;
setInterval(async () => {
  if (!state.authenticated || state.role !== "marketing" || !["feed", "cards", "posts-preview"].includes(state.view)
    || document.visibilityState !== "visible" || marketingRefreshInProgress) return;
  marketingRefreshInProgress = true;
  try {
    await render();
  } catch (error) {
    showToast(error.message || t("aiError"));
    console.error("Marketing updates could not be refreshed.", error);
  } finally {
    marketingRefreshInProgress = false;
  }
}, 10000);

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js").then(registration => {
    if (registration.waiting) {
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
    }
    registration.addEventListener("updatefound", () => {
      const worker = registration.installing;
      worker?.addEventListener("statechange", () => {
        if (worker.state === "installed" && navigator.serviceWorker.controller) {
          worker.postMessage({ type: "SKIP_WAITING" });
        }
      });
    });
  }).catch(error => console.error("Service worker registration failed.", error));
  navigator.serviceWorker.addEventListener("controllerchange", () => location.reload());
}

init();
