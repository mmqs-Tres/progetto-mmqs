# Lavoro di Gruppo — Registro Contributi, Branch, PR e Coding Agent

Questo file tiene traccia in tempo reale di **chi ha fatto cosa**, dei **branch e Pull Request principali** e degli **strumenti/coding agent usati** da ciascun membro.  
Verrà utilizzato come fonte diretta per compilare le sezioni **7 (Sviluppo con i coding agent)** e **8 (Lavoro di gruppo)** del `README.md` finale.

> **Regola anti-conflitti:** ad ogni PR, ogni membro aggiorna **solo la propria sottosezione** qui sotto (e la riga relativa al proprio branch nella tabella, se necessario).

---

## 1. Branch e Pull Request principali

| PR | Branch | Autore | Reviewers | Stato | Descrizione sintetica |
|---|---|---|---|---|---|
| PR #4 | `chore/project-setup` | Gabriele (`Fariguu`) | Marco, Jennifer | Mergiata (approvata da Jennifer) | Setup iniziale Express + SQLite, schema DB, `.gitignore`, `.env.example`, `decisioni.md`, `AGENTS.md`, shell frontend |
| PR #5 | `feat/auth-and-reports` | Gabriele (`Fariguu`) | Marco, Jennifer | Mergiata | Autenticazione RBAC (`cittadino`/`admin`), CRUD segnalazioni con interfaccia e test API |
| PR #6 | `feat/search-map-ui` | Jennifer (`jenniferdibenedetto`) | Gabriele, Marco | Mergiata | Ricerca farmaci e matching equivalenti AIFA, inquadramento Comune → ASL/Distretto, mappa Leaflet/Nominatim e UI |
| PR #7 | `feat/data-ingestion-admin` | Marco (`DarkFury17`) | Gabriele, Jennifer | Mergiata | Dataset ufficiali Puglia, seed DB, upload CSV/JSON Admin e pannello moderazione segnalazioni |
| PR #8 | `fix/integration-polish` | Gabriele (`Fariguu`) | Marco | Mergiata (approvata da Marco) | Integrazione finale, fix post-merge e verifica end-to-end |
| [PR #9](https://github.com/mmqs-Tres/progetto-mmqs/pull/9) | `docs/readme-and-screenshots` | Gabriele (`Fariguu`) | Marco, Jennifer | Aperta, in attesa di review | Screenshot finali, stesura completa del `README.md` di consegna e review UX/UI in `review-ux/` |
| [PR #63](https://github.com/mmqs-Tres/progetto-mmqs/pull/63) | `fix/sonar-duplication-prepare-datasets` | Gabriele (`Fariguu`) | Jennifer | Aperta, in attesa di review | Rimozione del codice duplicato in `scripts/prepare_datasets.js` segnalato da SonarQube, output verificato invariato |

---

## 2. Contributi per membro

### Farigu Gabriele Vitocosmo (`Fariguu`)
- **Branch principali:** `chore/project-setup`, `feat/auth-and-reports`, `fix/integration-polish`, `docs/readme-and-screenshots`, `fix/sonar-duplication-prepare-datasets`
- **Attività svolte:**
  - Setup architetturale del repository (`package.json`, `.gitignore`, `.env.example`, `src/app.js`, `src/server.js`, `src/db/schema.sql`, `src/db/database.js`, `src/middleware/auth.js`, shell `public/`).
  - Redazione di `decisioni.md`, `AGENTS.md` e `docs/lavoro-di-gruppo.md`.
  - Autenticazione JWT (`register`, `login`, `me`) con ruolo letto dal DB a ogni richiesta e `JWT_SECRET` obbligatorio (minimo 32 caratteri).
  - CRUD segnalazioni con permessi, ritorno in moderazione dopo la modifica e nessun dato dell'autore nelle risposte.
  - Interfaccia di accesso e segnalazioni (`public/js/reports-auth.js`), con evento `pharma:auth` per gli altri moduli.
  - 28 test API e verifica manuale nel browser.
  - Aggiornamento di `decisioni.md`, `AGENTS.md` e `.env.example` con le regole su autenticazione e segnalazioni.
  - Integrazione (`fix/integration-polish`): stile uniforme di form e Area Admin, layout responsive, schede farmaco e mappa utilizzabili con i dati reali.
  - Correzioni (`fix/integration-polish`): login unico, password di prova spostate in `.env`, rimozione dei dati d'esempio, ricerca senza accenti, CSP, messaggi di errore e 16 test di integrazione.
  - Documentazione (`docs/readme-and-screenshots`): README di consegna, screenshot e prova completa su un clone pulito.
  - Rimozione del codice duplicato in `scripts/prepare_datasets.js` (`fix/sonar-duplication-prepare-datasets`), segnalato dai controlli automatici di SonarQube dopo le correzioni Fortify e SonarQube: lettura CSV, normalizzazione di farmacie e parafarmacie, parsing di coordinate e importi, scrittura di JSON e campioni CSV spostati in funzioni condivise. Output verificato come identico a quello della versione precedente su dataset sintetici con casi limite.
  - Review UX/UI dell'app (`review-ux/`, sullo stesso branch `docs/readme-and-screenshots`): prove nell'app in esecuzione a 1280 e 375 px su otto flussi, analisi con quattro agenti in parallelo, verifica indipendente di ogni P0 e P1 e sintesi finale in `review-ux/REPORT.md`. Esito: decisione HOLD, 8 P1 confermati, nessun P0 confermato. Il report è il testo prodotto dall'agente di sintesi, copiato dall'orchestratore in `review-ux/REPORT.md` perché il sistema ha rifiutato la scrittura da parte del subagent; in testa c'è una nota di salvataggio.
- **Coding agent, modelli, approccio e skill usati:**
  - **Agent & Modello:** Antigravity (Gemini) per `chore/project-setup`; Claude Code (Claude Opus 5.5) per `feat/auth-and-reports`, `fix/integration-polish` e `docs/readme-and-screenshots`; Claude Code (Claude Haiku 5.5) per `fix/sonar-duplication-prepare-datasets`; Claude Code (Claude Haiku 5.5) come orchestratore della review UX/UI e i sette subagent specializzati su Haiku (Evidence Collector, UX Researcher, Persona Walkthrough Specialist, UI Designer, Accessibility Auditor, Reality Checker, UI Finish-Gate Reviewer)
  - **Approccio:** Planning guidato con domande preliminari + esecuzione passo-passo verificata con test (`chore/project-setup`); Plan Mode con analisi delle falle e piano approvato prima dello sviluppo (`feat/auth-and-reports`); verifica del `main` integrato, poi correzioni con test e prove nel browser (`fix/integration-polish`); review UX/UI in fasi (prove, analisi, verifica, sintesi) con un solo agente per le prove e subagent per l'analisi in parallelo, file di output separati e verifica delle citazioni prima della consegna
  - **Skill usate:** `built-in-browser` (inclusa in Claude Code desktop, di Anthropic) per la verifica nel browser di `feat/auth-and-reports` e `fix/integration-polish`; per la review UX/UI nessuna skill aggiuntiva (prove eseguite con Chrome di sistema via `playwright-core`); *(da annotare eventuali skill usate in `chore/project-setup`)*

---

### Di Palma Marco (`DarkFury17`)
- **Branch principali:** `feat/data-ingestion-admin`
- **Attività svolte:**
  - Estrazione e pulizia dei dataset ufficiali per la Regione Puglia dai dati aperti del Ministero della Salute e dell'AIFA: 1.308 farmacie attive, 628 parafarmacie attive, 257 comuni/distretti ASL pugliesi e 8.598 medicinali AIFA con suddivisione tra brand originator ed equivalenti generici in `data/raw/` (JSON e CSV campione).
  - Implementazione dello script di seed transazionale `data/seed.js` per SQLite con hashing password `bcryptjs`, creazione utenti inventati di prova (`admin@pharmapuglia.test`, `cittadino@pharmapuglia.test`), caricamento idempotente dei dataset e segnalazioni iniziali.
  - Implementazione router backend Admin in `src/routes/admin.routes.js`:
    - Protezione con middleware RBAC `requireAdmin`.
    - `POST /api/admin/upload/:dataset`: upload multi-formato CSV e JSON (via `multer` e `csv-parse`) per `pharmacies`, `medicines`, `districts`, con validazione e conteggio record (`inserted`, `updated`, `skipped`).
    - `GET /api/admin/reports`: listing completo con join su utenti e presidi e filtro opzionale `status`.
    - `PATCH /api/admin/reports/:id/status`: approvazione e rifiuto con validazione degli stati consentiti.
  - Sviluppo del frontend Admin in `public/js/admin.js` integrato nella tab `#tab-admin`:
    - Form reattivo per l'upload di dataset con visualizzazione immediata dell'esito.
    - Tabella di moderazione delle segnalazioni dei cittadini con filtro per stato e pulsanti contestuali di approvazione/rifiuto in tempo reale.
    - Card di accesso rapido per testare le funzionalità da utente amministratore.
  - Scrittura ed esecuzione dei test automatici completi per il modulo admin in `tests/admin.test.js` (RBAC, upload CSV/JSON, filtri e moderazione segnalazioni).
- **Coding agent, modelli, approccio e skill usati:**
  - **Agent & Modello:** Antigravity (Gemini 3.8 Flash)
  - **Approccio:** Analisi preliminare dei dati grezzi ministeriali ed AIFA (ispezione encoding cp1252/latin1, delimitatori, normalizzazione coordinate), planning delle attività diviso in step, sviluppo modulare guidato da test automatici con `node:test` e `supertest`.
  - **Skill usate:** Nessuna skill proprietaria; uso delle capacità native dell'agent per orchestrazione del workspace, esecuzione comandi di test e refactoring mirato.

---

### Dibenedetto Jennifer (`jenniferdibenedetto`)
- **Branch principali:** `feat/search-map-ui`, `fix/ui-and-docs-jennifer`
- **Attività svolte:**
  - Implementazione degli endpoint REST in `src/routes/search.routes.js` con query SQLite parametrizzate (`?`) alimentati dai dataset caricati tramite `npm run seed` o upload Admin (con ricerca insensibile ad accenti e apostrofi via funzione SQL `fold` e conteggio totale dei risultati introdotti in PR #8):
    - `GET /api/medicines`: ricerca farmaci AIFA per nome commerciale, principio attivo, codice AIC/ATC o titolare, con calcolo automatico dei farmaci equivalenti (stesso principio attivo ordinati per `price ASC`, con prezzi assenti in fondo) e del risparmio potenziale.
    - `GET /api/districts`: inquadramento territoriale Comune → ASL e Distretto Socio-Sanitario della Regione Puglia con conteggio dei presidi afferenti.
    - `GET /api/pharmacies`: ricerca farmacie e parafarmacie con join sui distretti ASL, calcolo distanza geodetica (formula di Haversine), filtro per raggio in km e ordinamento per vicinanza.
    - `GET /api/geocode`: geocoding indirizzi e Comuni tramite OpenStreetMap Nominatim (`NOMINATIM_USER_AGENT`) con fallback locale sui Comuni e presidi pugliesi.
  - Progettazione e sviluppo della UI nella vista `Cerca & Mappa` (`public/index.html`, `public/css/style.css`) e della logica frontend (`public/js/search-map.js`) con mappa interattiva Leaflet (`preferCanvas`), marker differenziati per farmacie/parafarmacie, cerchio del raggio di ricerca, geolocalizzazione GPS e link alle indicazioni stradali.
  - Verifica e rifinitura pre-consegna (`fix/ui-and-docs-jennifer`): verifica end-to-end dei flussi (seed da 8.598 farmaci / 1.936 presidi / 257 distretti, segnalazioni, moderazione admin, upload CSV, mappa e GPS), allineamento delle etichette UI alle liste di trasparenza AIFA e ai dati distrettuali disponibili, sostituzione degli esempi di ricerca con farmaci presenti nel dataset e disattivazione visiva del filtro "Senza ricetta" finché mancano i relativi dati.
- **Coding agent, modelli, approccio e skill usati:**
  - **Agent & Modello:** Antigravity (Gemini)
  - **Approccio:** Plan Mode (`/plan`) con analisi preliminare di `decisioni.md` e `AGENTS.md`, piano di implementazione strutturato, sviluppo modulare nel perimetro del branch `feat/search-map-ui` e verifica automatica/browser su `fix/ui-and-docs-jennifer`.
  - **Skill usate:** Nessuna skill esterna aggiuntiva (utilizzo diretto delle linee guida e regole di repository definite in `AGENTS.md` e `decisioni.md`).
