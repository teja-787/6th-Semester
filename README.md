# Team 15 — 6th Semester Academic Hub

A public, responsive academic platform for Team 15 at Amrita Vishwa Vidyapeetham. It brings the nine semester courses, learning notes, repository resources, and interactive course demonstrations into one place and is open to all visitors.

## Navigation and website structure

The shared sticky navigation links to:

- **Home:** introduction and team profiles.
- **Courses:** searchable nine-course catalogue; each card opens its course fundamentals.
- **Projects:** nine interactive course demonstrations and their individual pages.
- **Resources:** course-wise notes and files.
- **Team 15:** member profiles at the bottom of Home.

`website/assets/js/site-shell.js` provides consistent navigation, mobile menu, active-page state, theme toggle, and copyright year on all pages. Light/dark preference is stored in the browser.

## Repository layout

```text
.github/workflows/deploy.yml     GitHub Pages deployment
scripts/build_resources_index.py Generates the course resource index before deploy
website/
  index.html                     Public landing page
  courses.html                   Course catalogue
  course.html                    Reusable course fundamentals page
  resources.html                 Course-wise resource library
  projects/                      Project gallery and individual demonstrations
  courses.json                   Course catalogue and material metadata
  courses/                       Course notes, code, and uploaded files
```

The site uses plain HTML, CSS, and JavaScript and deploys directly from `website/` with GitHub Pages. No authentication, Supabase configuration, build secrets, or npm dependencies are required.

## Run locally

Because the site loads `courses.json` with `fetch`, run a local HTTP server from the `website` folder:

```bash
cd website
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Push changes to the repository's `main` branch.
2. In GitHub, open **Settings → Pages** and set the source to **GitHub Actions**.
3. The included workflow discovers resources and deploys the `website/` directory.
4. The public website is available at `https://teja-787.github.io/6th-Semester/`.

For a user/organisation site repository named `YOUR-USERNAME.github.io`, the URL is `https://YOUR-USERNAME.github.io/`.

## Add materials and update navigation

Place each file in the correct course folder. For example:

`courses/23MAT313-Mathematics-for-Intelligent-Systems/notes/unit-01-vectors.pdf`

The deployment workflow scans files in the course folders and generates `website/resources-index.json`, so new files are listed in the resource library after deployment. For local preview of newly added files, run `python scripts/build_resources_index.py` from the repository root before serving `website/`.

- Add a course or update course descriptions in `website/courses.json`.
- Add its original introductory notes and official source in `website/assets/js/course.js`.
- Add project cards and links in `website/projects/index.html`.
- Keep the shared navigation and theme behavior in `website/assets/js/site-shell.js`.
- Add team photos at `website/assets/images/team/teja.jpg` and `website/assets/images/team/aparna.jpg`; initials remain as placeholders when no photo is supplied.
- The footer year updates automatically.

### Important static-site limitation

GitHub Pages serves static files. Visitors can inspect the website's HTML, CSS and JavaScript using browser developer tools. Any file committed under `courses/` and deployed or linked publicly can be accessed by visitors. Do not commit confidential, personal, restricted, or assessment materials that you are not authorised to share. A private GitHub repository does not make files served by a public GitHub Pages site private.

## Team workflow

- `main`: reviewed, deployable version.
- `dev`: integration branch for work in progress.
- `feature/<short-description>`: individual changes.
- Use pull requests into `dev`; merge `dev` into `main` after review.
- Give each teammate **Write** access only if they need to contribute. Keep repository administration with one owner.
