# Siwar Ghammem — Personal Portfolio

A responsive, black-and-pink (`#0C0B10` & `#F28AB9`) personal portfolio built for **Siwar Ghammem**, Second-Year Business Computing student (Group G3) at **ESSECT, Tunisia**.

## Project Structure

- **Interactive Web App (`src/`)**: React + TypeScript + Tailwind CSS application with live in-browser content editing (`Edit Content`), inline PDF CV preview & download, and a built-in **HTML / CSS / JS** exporter.
  - `src/data/portfolioData.ts` — Centralized editable content for every section (Home, About, Skills, Projects, Education, Certifications, Leadership, CV, Contact).
  - `src/components/` — Modular section components (`Navbar`, `HeroSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `CredentialsSection`, `CvSection`, `ContactSection`).
- **Separated Vanilla HTML / CSS / JS (`standalone/`)**:
  - `standalone/index.html`
  - `standalone/style.css`
  - `standalone/script.js`
- **CV PDF Asset**:
  - `public/assets/aistudio/CV_Siwar_Ghammem__4__6da4f1da.pdf`

## Editing Your Content

1. **In the Live App**: Click **Edit Content** in the footer to update headings, links (LinkedIn, GitHub, email), skills, project descriptions, or upload project screenshots and a replacement CV PDF.
2. **In Code**: Edit `src/data/portfolioData.ts` (for the React app) or `standalone/index.html`, `standalone/style.css`, and `standalone/script.js` (for static HTML/CSS/JS hosting).

## Deploying to GitHub & GitHub Pages

1. Initialize and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```
2. **Option A — Deploy the React/Vite App**:
   Run `npm run build` and deploy the `dist/` folder to GitHub Pages, Vercel, or Netlify.
3. **Option B — Deploy Pure HTML / CSS / JS**:
   Use the files in `standalone/` (or click **HTML / CSS / JS** in the app footer to download `index.html`, `style.css`, and `script.js` with your customized text) and enable **GitHub Pages** from your repository settings.
