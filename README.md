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


## AI Coach MVP (new)

The AI Coach is an optional feature. Existing workout logging, offline tracking and Google Sheets sync continue to work without it.

### Architecture

- \`index.html\` and \`ai-coach.js\` provide the responsive PWA coach UI.
- \`api/coach.js\` is a Vercel serverless endpoint that calls the Gemini API.
- The Gemini API key and AI Coach access code are server-side environment variables. Never put either secret in browser code or commit them to Git.
- Coaching profile and recent chat history are stored in this browser. A bounded snapshot of recent workout, body, habit and food records is sent only when the user asks the coach a question.

### Deploy the AI Coach API

1. Create or select a Vercel project connected to this repository. Set its Root Directory to the repository root.
2. Add these environment variables in Vercel (Development, Preview and Production as needed):
   - \`GEMINI_API_KEY\` — your Gemini API key.
   - \`AI_COACH_ACCESS_CODE\` — a long, private random access code that you choose.
   - \`GEMINI_MODEL\` — optional; defaults to \`gemini-2.5-flash\`.
   - \`COACH_ALLOWED_ORIGINS\` — optional comma-separated list of exact app origins. Leave unset for same-origin requests.
3. Deploy the \`ai-coach-mvp\` branch as a Preview deployment.
4. In the deployed app, open **Settings → AI Coach connection**. Paste the Preview URL followed by \`/api/coach\` and enter the same access code configured in Vercel.
5. Save settings, then select **Test AI connection**. The endpoint should return a successful health response.
6. Open **AI Coach** and try “Review my progress”.

### Important

- Do not share the AI Coach access code or Gemini API key.
- The optional browser access code is stored in this browser's local settings; use a private device and avoid sharing it. For a public multi-user launch, replace this shared-code gate with proper user authentication and per-user rate limits.
- Add your app's exact URL to \`COACH_ALLOWED_ORIGINS\` if you host the frontend separately from the API.
- AI outputs are educational, not medical advice. The recovery number already shown in the app is a heuristic, not a clinical score.
- The AI endpoint is online-only. All existing tracker features remain available offline.
