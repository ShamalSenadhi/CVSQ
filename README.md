# CVS-Q app

## 1. Google Sheet
1. Create a new Google Sheet, then open Extensions > Apps Script.
2. Paste `google-apps-script.gs` and change SECRET.
3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
4. Copy the URL ending in `/exec`.

## 2. Run
1. Copy `.env.local.example` to `.env.local`, then add the URL and the same secret.
2. `npm install`
3. `npm run dev` and open http://localhost:3000

## 3. Put it online
Import the project into Vercel, add the two environment variables, and deploy. Share that link.
