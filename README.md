# Fitness Tracker v3

A simple PWA for functional fitness, fat-loss tracking and Google Sheets storage.

## Files

- `index.html` — complete web app
- `manifest.json` — PWA manifest
- `sw.js` — offline service worker
- `icon-192.png` / `icon-512.png` — PWA icons
- `apps-script/Code.gs` — matching Google Apps Script backend

## Google Sheets

Create these tabs with the exact names:

- `Bodyweight`
- `Measurements`
- `Workouts`
- `Daily habits`
- `Food`

The included Apps Script writes and reads those tabs.

## Deployment

1. Open Google Apps Script.
2. Paste `apps-script/Code.gs`.
3. Set `SPREADSHEET_ID` to your spreadsheet ID.
4. Deploy as a Web App.
5. Execute as yourself.
6. Allow access to anyone who needs to use the app.
7. Put the Web App `/exec` URL into the app's Settings page if it differs from the default.

## GitHub Pages

Upload the files to the repository root and enable GitHub Pages from the `main` branch.

## Sync behavior

- The app stores an offline copy in browser localStorage.
- Saving a weight, measurement, workout, habit or food entry sends it to Google Sheets.
- `Sync Sheets` reads the Google Sheets API and merges remote rows into the local cache.
- If the browser cannot read the Apps Script GET endpoint, the app continues to work locally and POST saving may still work.

## Workout approach

The plan emphasizes functional patterns rather than bodybuilding volume:

- Squat
- Hinge
- Push
- Pull
- Single-leg work
- Carries
- Anti-rotation/core

Progression uses previous weight, reps and RIR as guidance rather than forcing maximal loads.


## Updated weekly workout plan

The weekly plan is defined in `index.html` in the `const PLAN` object. Each exercise entry uses:
`[exercise name, movement/focus note, number of sets, minimum reps, maximum reps, rest seconds]`.

The Workout screen displays the rest target. For carries and planks, the target range is seconds or steps as described in the movement note; enter the count in the reps field. The app stores prior workouts by exercise name, so keep names unchanged when you want suggestions to reuse that exercise's history.

After replacing files on a hosted PWA, refresh the page. The service-worker cache version is bumped to `fitness-tracker-v6` so the new app shell can be installed.


## AI Coach MVP

The AI Coach is an optional feature. Existing workout logging, offline tracking and Google Sheets sync continue to work without it.

### Architecture

- `index.html` and `ai-coach.js` provide the responsive PWA coach UI.
- The frontend sends a bounded snapshot of recent workout, body, habit and food data only when the user asks a question.
- A Cloudflare Worker calls the Gemini API. The Gemini API key and AI Coach access code remain server-side secrets and must never be committed to Git or placed in browser code.
- Coaching profile and recent chat history are stored in this browser.

### Cloudflare Worker

The deployed Worker endpoint for this app is:

`https://fitness-tracker-ai-coach.prawin150798.workers.dev`

Configure these Worker bindings:

- `GEMINI_API_KEY` — Secret containing your Gemini API key.
- `AI_COACH_ACCESS_CODE` — Secret containing a private access code.
- `COACH_ALLOWED_ORIGINS` — Plain text: `https://prawin150798-design.github.io`.

The Worker supports the `health` and `coach` actions, enforces the access code, validates the browser origin, and limits request sizes.

### Connect the app

1. Open the app and go to **Settings → AI Coach API connection**.
2. Use the Worker URL above (do not append `/api/coach`).
3. Enter the same private access code configured in the Worker secret.
4. Save the settings and select **Test AI connection**.
5. Open **AI Coach** and try “Review my progress”.

### Important

- Never share the AI Coach access code or Gemini API key.
- The access code is stored in this browser's local settings. For a public multi-user launch, replace this shared-code gate with proper user authentication and per-user rate limits.
- AI outputs are educational, not medical advice. The recovery number already shown in the app is a heuristic, not a clinical score.
- The AI endpoint is online-only. All existing tracker features remain available offline.
