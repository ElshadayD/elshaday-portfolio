# Elshaday Desalegn Asfaw — AI Research Portfolio

Static site (HTML, CSS, vanilla JS). No build step, so it deploys to Vercel as-is.

## Structure
```
index.html   page layout
styles.css   design (dark/light themes)
script.js    content (PROJECTS, JOBS, SKILLS at the top) + interactions
vercel.json  headers + clean URLs
assets/Elshaday_Desalegn_CV.pdf
```

## Edit content
Open `script.js`. Add a project by copying an object in `PROJECTS`; paste a hosted demo URL into its `demo` field.
Python demos (e.g. SimCLR) can't run on Vercel: host them on a Hugging Face Space and paste that URL.

## Run locally
`python -m http.server 8000` then open http://localhost:8000

## Deploy: GitHub + Vercel
1. Create a GitHub repo (e.g. `elshaday-ai-portfolio`) and upload all files, or:
   `git init && git add . && git commit -m "portfolio" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. Go to vercel.com, sign in with GitHub, then Add New → Project → Import your repo.
3. Framework Preset: **Other**. Leave build command and output directory empty. Click Deploy.
Every push to `main` redeploys automatically.
