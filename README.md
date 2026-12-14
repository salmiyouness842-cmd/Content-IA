# Content IA

Progressive web application for iPhone and Android, with a localhost-only development API for field submissions, resumable private media uploads, Gemini/Claude analysis, agency exports, and server-calculated KPIs.

## Local development

Requirements: Node.js 22 or newer (the development database uses Node's built-in `node:sqlite`).

1. Copy `.env.example` to `.env` (`Copy-Item .env.example .env` in PowerShell).
2. Put a newly generated `GEMINI_API_KEY` or `ANTHROPIC_API_KEY` in `.env`. The key pasted into chat and shown in the screenshot is exposed: revoke it in Google AI Studio and do not reuse it. Never paste keys into the browser/chat or commit `.env`.
3. Run `npm start`, then open <http://localhost:4173>. Restart the server after changing `.env`.
4. Choose the local development role on the welcome screen. This login is for localhost development only and is not company authentication.

The server binds to `127.0.0.1`. It stores SQLite data in `data/contentia.sqlite` and private uploads under `data/private/`. These folders are excluded from Git. Uploads use resumable Tus-compatible requests; completed media remains private and the server queues analysis when every original is uploaded. Marketing users can review generated cards, add domains and locations, add Marketing users, and download the accepted posts from the Brief screen. KPIs are queried from saved server data.

The server maintains one workbook at `data/private/exports/posts-generes.xlsx`. It contains only accepted (`Valide`) posts and has four columns: `Thème`, `Titre du sujet`, `Texte du post`, and `Hashtags`. The workbook is updated after approval, editing, or reopening a card and can be downloaded from the Brief screen.

AI analysis has a one-minute total time budget. The server caps `AI_TIMEOUT_SECONDS` at 60 seconds, including provider retries and JSON correction attempts.

State-changing requests retain same-origin and CSRF checks. CSRF tokens stay stable for a session across tabs, and the client refreshes a stale token once before retrying.

Photos larger than 1 MB are compressed in the browser for AI analysis; the original is retained for review and agency export. Videos are kept original, with analysis frames prepared by FFmpeg. The user selects a domain station manually; the app does not collect GPS coordinates.

Terrain must provide a media file, entity, station, theme, and field note. The name and job title can be edited in the form and are saved to the local profile when the update is submitted; the server supplies the author and date. The optional “Me citer” checkbox controls whether the author may appear in the generated copy.

The completed field upload starts analysis automatically. Gemini receives the media and submission fields and returns an editorial analysis, idea, complete 600–1,200-character LinkedIn post, and 3–5 separate hashtags. The server removes known checkbox/field-label wrappers from a note before prompting and validation, then applies keyword-based checks for the note's facts, entity, station, date reference, and author-citation choice, along with format and length checks. These keyword checks are heuristic, not proof of semantic accuracy. Invalid output is retried once before the update is marked as failed. Marketing can edit or copy the post and hashtags, and regenerate the card. Provider credentials are read only by the server from environment variables; a provider cannot be enabled unless its server-side key is configured.

Tus media transfers can resume after the network returns, as long as the local server is still running. In this localhost-only development mode, an update cannot be queued if the local server itself is unavailable. Access from other devices and production offline synchronization require the secured company deployment described below.

## Validation

```powershell
npm run check
npm test
```

## Important deployment boundary

This is a local development implementation, not an enterprise deployment. The local sign-in is deliberately not Microsoft Entra ID, and the database is SQLite rather than SQL Server/Azure SQL. The server refuses non-loopback binds and production mode until company authentication and deployment safeguards are implemented. Do not expose it to a LAN or the public internet. iPhone/Samsung installation over HTTPS, Entra ID, enterprise authorization, SQL Server/Azure SQL, managed private object storage, production secret management, backups, monitoring, and operational review remain required for production.
