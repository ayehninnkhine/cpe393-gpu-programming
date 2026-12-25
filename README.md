# CPE 393 – GPU Programming

Course information and 2026 final project showcase for the Department of Computer Engineering, KMUTT.

## Preview locally

Open `index.html` in a browser, or start a static server from the repository root:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000/. No build process, API, or dependency installation is required.

## Publish to GitHub Pages

1. Create a GitHub repository named `cpe393-gpu-programming`.
2. Extract the ZIP and put the contents of `cpe393-site/` (including the `assets/` directory and `.nojekyll`) in the repository root. `index.html` must be at the root, not inside another directory.
3. Commit and push to `main`.
4. Under **Settings → Pages → Build and deployment**, select **Deploy from a branch**, branch `main`, folder `/(root)`, and save.
5. When deployment finishes, use the URL GitHub displays, normally `https://YOUR-USERNAME.github.io/cpe393-gpu-programming/`.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Optional Git CLI (after creating the empty repository; replace YOUR-USERNAME):
```sh
git init
git add .
git commit -m "Add CPE 393 course website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cpe393-gpu-programming.git
git push -u origin main
```

## Update course information

- `index.html`: course introduction and teaching team.
- `syllabus.html`: learning outcomes, schedule, tentative assessment, class policies, and references.
- `projects.html`: ten 2026 projects, kept in the instructor's specified title order. Project cards contain public GitHub repository links and report-derived summaries.
- `project-guide.html`: final project submission requirements, complete grading rubric, and interactive checklist.
- `assets/styles.css`: visual design and responsive/print layout.
- `assets/site.js`: project filters, search, and checklist. No personal data is collected.
- `assets/gpu-hero.png`: generated illustrative GPU image.

Course information is based on the August 2026 syllabus, September teaching schedule revision, and December project guidelines, supplemented by the later known project deadline and December 17 final examination. The overall assessment weights were marked tentative in the syllabus. Review these, instructor details, and any historical dates before public posting.

No student scores, student ID numbers, report PDFs, source ZIPs, or private grading notes are included. The showcase links to public repositories; review each repository's license and availability before reusing its code. The source does not include a blanket license for student projects or university material.
