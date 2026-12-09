# Siwar Ghammem — Personal Portfolio

A responsive, black-and-pink (`#0C0B10` & `#F28AB9`) personal portfolio built for **Siwar Ghammem**, Second-Year Business Computing student (Group G3) at **ESSECT, Tunisia**.

## Project Structure

- **Interactive Web App (`src/`)**: React + TypeScript + Tailwind CSS application with live in-browser content editing (`Edit Content`), inline PDF CV preview & download, and a built-in **HTML / CSS / JS** exporter.
  - `src/data/portfolioData.ts` — Centralized editable content for every section (Home, About, Skills, Projects, Education, Certifications, Leadership, CV, Contact).
  - `src/components/` — Modular section components (`Navbar`, `HeroSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `CredentialsSection`, `CvSection`, `ContactSection`).
- **GitHub Pages Automation (`.github/workflows/deploy.yml`)**: Automatically builds `dist/` with Vite `base: '/siwar-portflio/'` and deploys to GitHub Pages on every push to `main`.
- **Separated Vanilla HTML / CSS / JS (`standalone/`)**:
  - `standalone/index.html`
  - `standalone/style.css`
  - `standalone/script.js`
- **CV PDF Asset**:
  - `public/assets/aistudio/CV_Siwar_Ghammem__4__6da4f1da.pdf`

## Deploying to GitHub Pages (`siwarghammem/siwar-portflio`)

1. Push the project to your repository:
   ```bash
   git init
   git add .
   git commit -m "Configure portfolio for GitHub Pages"
   git branch -M main
   git remote add origin https://github.com/siwarghammem/siwar-portflio.git
   git push -u origin main
   ```
2. In your GitHub repository, open **Settings → Pages**, and under **Build and deployment → Source**, select **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` will build the app and publish it to `https://siwarghammem.github.io/siwar-portflio/`.
