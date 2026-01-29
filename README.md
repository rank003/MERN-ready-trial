# express-vercel-react-mongo

A deployable Vercel project:
- **Backend**: Express (Serverless Function) with MongoDB via Mongoose
- **Frontend**: React (Vite) with 5 pages using React Router
- **Last page**: Lead form (name + US phone) -> POST `/api/leads` -> MongoDB

## 1) Install
```bash
npm install
```

## 2) Add MongoDB env var
Create a MongoDB Atlas DB (or any MongoDB) and set:

- `MONGODB_URI` = your connection string

### Local (macOS/Linux)
```bash
export MONGODB_URI="mongodb+srv://..."
npm run dev
```

### Local (Windows PowerShell)
```powershell
$env:MONGODB_URI="mongodb+srv://..."
npm run dev
```

## 3) Run frontend locally (optional)
In another terminal:
```bash
npm run dev:client
```
This runs Vite on its own port for frontend development.

## 4) Build React into `public/` (what Vercel serves)
```bash
npm run build
```
This does:
- `client` build -> `client/dist`
- copies `client/dist` -> `public/`

## 5) Deploy to Vercel
1. Push to GitHub and import into Vercel **or** use CLI:
```bash
npx vercel
```

2. In Vercel Project → Settings → Environment Variables:
- add `MONGODB_URI`

## Routes
- Frontend pages: `/`, `/about`, `/services`, `/projects`, `/lead`
- API: `/api/health`, `/api/leads`

## Vercel Serverless
This project includes `api/index.js` so Vercel runs the Express app as a Serverless Function.
