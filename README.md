# myresumefolio — Resume-to-Portfolio Generator

**myresumefolio** is a stateless, zero-manual-entry full-stack web application that automatically transforms an uploaded PDF resume into a responsive, modern digital portfolio website — complete with light/dark mode and one-click standalone HTML export.

Built for the **Work2Hire Full Stack Technical Assessment**.

## Live Deployment

- **Frontend (Vercel)**: [https://myresumefolio-kappa.vercel.app/](https://myresumefolio-kappa.vercel.app/)
- **Backend API (Render)**: [https://myresumefolio.onrender.com](https://myresumefolio.onrender.com) (`GET /api/health`)

---

## Implementation Approach & Architectural Decisions

1. **Native Gemini PDF Understanding + Structured Outputs (No Fragile Text Extraction)**
   - Traditional PDF text extractors (such as `pdf-parse`) often scramble multi-column layouts, tables, sidebars, and section hierarchy commonly found in modern resumes.
   - Instead, `myresumefolio` passes the in-memory PDF buffer directly to **Google Gemini (`gemini-3.1-flash-lite`)** as inline base64 (`mimeType: "application/pdf"`) alongside `responseMimeType: "application/json"` and a strict `responseSchema`.
   - This preserves visual layout semantics while guaranteeing predictable, schema-validated JSON output.

2. **Strict Grounding (Zero Hallucinations & Zero Empty Sections)**
   - Gemini is instructed never to fabricate details, return `[]` / `null` for absent sections, and only synthesize a brief 2-sentence `about` bio from verified resume facts when no summary is present.
   - Both the backend (`sanitizePortfolioData`) and frontend (`PortfolioView` & `htmlExporter`) omit any missing section completely so the rendered portfolio never displays blank placeholders.

3. **Stateless, Frictionless Architecture**
   - No user accounts, login/signup walls, or database persistence.
   - Uploaded PDFs are handled strictly in memory via `multer.memoryStorage()` (max 5 MB, MIME + extension + `%PDF-` magic-header validation) and never written to disk.
   - You can also test the complete experience in one click using the **Try with Sample Resume** button.

4. **Portable Static HTML Export**
   - From the generated portfolio view, users can click **Download HTML** in the floating action bar to export a self-contained `index.html` (powered by Tailwind CSS CDN) ready for GitHub Pages, Netlify Drop, or Vercel.

---

## Tech Stack

- **Frontend (`client/`)**: React 19, Vite 6, Tailwind CSS 3, Lucide React
- **Backend (`server/`)**: Node.js (ESM), Express, `@google/genai`, Multer (`memoryStorage`), Helmet, CORS, `express-rate-limit`, dotenv

---

## Project Structure

```text
myresumefolio/
├── client/                  # React (Vite) + Tailwind CSS + Lucide icons
│   ├── src/
│   │   ├── components/
│   │   │   ├── FloatingActionBar.jsx
│   │   │   ├── PortfolioView.jsx
│   │   │   ├── ProcessingView.jsx
│   │   │   └── UploadView.jsx
│   │   ├── data/
│   │   │   └── sampleResume.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   ├── htmlExporter.js
│   │   │   └── url.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tests/
│   │   └── exporter.test.js
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── docs/
│   └── screenshots/
│       ├── portfolio-dark.png
│       ├── portfolio-light.png
│       ├── processing-view.png
│       └── upload-view.png
├── examples/
│   └── sample-portfolio.html
├── server/                  # Node.js (ESM) + Express API
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── upload.js
│   ├── routes/
│   │   └── resumeRoutes.js
│   ├── services/
│   │   └── geminiService.js
│   ├── tests/
│   │   └── server.test.js
│   ├── utils/
│   │   └── errors.js
│   ├── .env.example
│   ├── app.js
│   ├── index.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## Local Setup & Execution Instructions

### Prerequisites
- **Node.js** v18+ (tested with Node.js v24) and **npm**
- A **Google Gemini API key** from [Google AI Studio](https://aistudio.google.com/apikey)

### 1. Clone the Repository

```bash
git clone https://github.com/nayanajmera/myresumefolio
cd myresumefolio
```

### 2. Configure & Start the Backend (`server/`)

```bash
cd server
npm install
```

Create your local environment file from the example template:

```bash
cp .env.example .env
```
*(On Windows PowerShell: `Copy-Item .env.example .env`)*

Open `server/.env` and set your **Gemini API key**:

```env
PORT=5000
GEMINI_API_KEY=your_actual_gemini_api_key
GEMINI_MODEL=gemini-3.1-flash-lite
CLIENT_URL=http://localhost:5173
```

Start the Express server:

```bash
npm run dev
```

The API server will run at `http://localhost:5000`. You can verify it with:
- `GET http://localhost:5000/api/health`
- `POST http://localhost:5000/api/parse-resume` (`multipart/form-data`, field name `resume`)

### 3. Configure & Start the Frontend (`client/`)

Open a new terminal window/tab:

```bash
cd client
npm install
npm run dev
```

The React app will start at `http://localhost:5173` (with `/api` automatically proxied to `http://localhost:5000` via `vite.config.js`). No `client/.env` file is required for local development — `BACKEND_URL` automatically defaults to `localhost:5000` when unset.

> **Note:** Even without setting a `GEMINI_API_KEY`, you can click **"Try with Sample Resume"** on the upload page to preview the processing flow, generated portfolio, dark/light theme toggle, and static HTML export.

---

## API Configuration & Security

- **Backend Environment Variables (`server/.env.example`)**:
  - `PORT`: Backend server port (default `5000`).
  - `GEMINI_API_KEY`: Required for live PDF parsing via `@google/genai`. Never commit `.env`.
  - `GEMINI_MODEL`: Gemini model identifier (default `gemini-3.1-flash-lite`).
  - `CLIENT_URL`: Allowed CORS origin(s), comma-separated for multiple domains (default `http://localhost:5173`).
- **Frontend Environment Variables (`client/.env.example`)**:
  - `BACKEND_URL`: Optional backend URL (e.g., for Vercel deployments). When unset, the frontend automatically falls back to `localhost:5000`.
- **Rate Limiting**: `POST /api/parse-resume` is limited to **15 requests per 15 minutes per IP**.
- **Upload Validation**: Rejects non-PDF files, spoofed headers lacking `%PDF-`, empty files, and files over **5 MB**.
- **Resilient Upstream Error Reporting**: Transient Gemini API capacity spikes (`503` / high-demand errors) and quota limits (`429`) are surfaced with explicit, user-friendly reasons in the UI rather than generic failures. If the Gemini free tier is temporarily experiencing high demand, you can retry shortly or click **"Try with Sample Resume"** to test the full portfolio experience immediately.

---

## Running Tests & Production Build

### Backend Tests
```bash
cd server
npm test
```

### Frontend Tests & Production Build
```bash
cd client
npm test
npm run build
```

---

## Screenshots

### 1. Landing Page
![Landing View](./docs/screenshots/upload-view.png)

### 2. Processing State
![Processing View](./docs/screenshots/processing-view.png)

### 3. Generated Portfolio Page (Light & Dark Mode)
![Generated Portfolio Light](./docs/screenshots/portfolio-light.png)
![Generated Portfolio Dark](./docs/screenshots/portfolio-dark.png)

---

## Example Exported Portfolio

An example standalone portfolio exported via the **Download HTML** button is included at:

- [`examples/sample-portfolio.html`](./examples/sample-portfolio.html) — self-contained static HTML file (open directly in any browser; uses synthetic/anonymised resume data per Work2Hire submission guidelines).
