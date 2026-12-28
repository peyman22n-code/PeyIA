# peyIA — peyIA CORE 0.1

A first, local-first web prototype for peyIA.

## Included
- Responsive web interface
- Language switcher: English, Persian, German, Spanish, French, Arabic
- RTL layout for Persian and Arabic
- Local conversation demo (not connected to an AI model)
- Local memory list with add/delete
- peyIA ID placeholder screen
- Basic PWA manifest and service worker

## Run
The simplest option is to open `index.html` in a modern browser.

For service-worker/PWA testing, serve this folder over localhost, for example:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Important prototype limits
- No real account, authentication, cloud sync, or server database.
- Memory is stored in browser `localStorage` on this device only.
- Chat responses are demonstration text. No AI provider or API key is connected.
- Do not store sensitive or critical information in this prototype.

## Next engineering milestone: peyIA CORE 0.2
1. Add a secure backend and database.
2. Implement account creation and authentication.
3. Add user-controlled memory APIs (read, edit, export, delete).
4. Connect an AI model through a server-side adapter; never expose API keys in browser code.
5. Add consent, retention, encryption, audit logs, and account deletion workflows before real personal use.
6. Add automated tests and deployment pipeline.

## Suggested architecture
- Frontend: Next.js or a progressive web app
- Backend: Python / FastAPI
- Database: PostgreSQL; pgvector only when semantic retrieval is needed
- Authentication: standards-based OAuth/OIDC provider
- AI orchestration: server-side peyIA ENGINE with explicit tool permissions
- Mobile: reuse backend and product APIs; build a dedicated mobile client later
