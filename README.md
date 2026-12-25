# Semester Academic Hub

## Team 15 website

The public hub is under `website/` and includes the Team 15 profile section, Supabase account pages, protected dashboard/resource areas, nine course fundamentals and nine working course demonstrations.

### Supabase configuration

1. Create a Supabase project.
2. Enable email/password authentication.
3. Enable email confirmation.
4. Keep open registration enabled.
5. Add the public project URL and anon key to `website/assets/js/config.js`.
6. Configure the site URL and email redirect URLs in Supabase Authentication settings.

Never place a Supabase service-role key in browser code or the `website/` directory.

### Supabase dashboard settings

Configure Supabase Authentication → URL Configuration:

- **Site URL:** `https://teja-787.github.io/6th-Semester/`
- **Production redirect URL:** `https://teja-787.github.io/6th-Semester/auth.html`
- **Production password recovery URL:** `https://teja-787.github.io/6th-Semester/auth.html#reset`
- **Local redirect URL:** `http://localhost:8000/auth.html`
- **Local password recovery URL:** `http://localhost:8000/auth.html#reset`

Enable Email provider and Confirm email. Open registration does not require an invitation or administrator approval.

GitHub Actions requires repository secrets:

- `VITE_SUPABASE_URL`: `https://myftakadzaidjvcadphd.supabase.co`
- `VITE_SUPABASE_ANON_KEY`: the Supabase publishable key

The deploy workflow writes these values to `website/assets/js/config.js` at deployment time. Do not add them to tracked source manually or add a service-role key.

For local testing, serve `website/` from a local HTTP server and temporarily set `window.TEAM15_SUPABASE_ANON_KEY` in `website/assets/js/config.js`, or generate it using the same runtime values; do not commit the resulting local key.

### Team photos and projects

- Replace the illustrated initials in the profile cards by adding `website/assets/images/team/teja.jpg` and `website/assets/images/team/aparna.jpg`.
- Keep the same 4:3 card proportions for consistent profile-card layouts.
- Add or update sample project cards in `website/projects/index.html`.
- Add course fundamentals through the reusable template in `website/course.html`; course content is maintained in `website/assets/js/course.js`.
- The copyright year is calculated automatically in JavaScript and requires no manual updates.

A lightweight, responsive academic resource portal built with plain HTML, CSS and JavaScript. It is designed for a three-person team and deployed as a public static website with GitHub Pages.

## Repository layout

```text
semester-academic-hub/
├── .github/workflows/deploy.yml
├── website/                 # Public website root
│   ├── index.html
│   ├── courses.json         # Course catalogue and material links
│   └── assets/
├── courses/                 # Source materials, grouped by course
└── docs/                    # Team workflow and conventions
```

## Run locally

Because the site loads `courses.json` with `fetch`, run a local HTTP server from the `website` folder:

```bash
cd website
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Create a GitHub repository named `semester-academic-hub`.
2. Upload/push the contents of this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages** and set the source to **GitHub Actions**.
4. The included workflow deploys the `website/` directory on each push to `main`.
5. Your public site will be available at `https://YOUR-USERNAME.github.io/semester-academic-hub/`.

For a user/organisation site repository named `YOUR-USERNAME.github.io`, the URL is `https://YOUR-USERNAME.github.io/`.

## Add materials

Place each file in the correct course folder. For example:

`courses/23MAT313-Mathematics-for-Intelligent-Systems/notes/unit-01-vectors.pdf`

Then update the corresponding course entry in `website/courses.json` if you want to add a direct file link or a new material category.

### Important static-site limitation

GitHub Pages serves static files. Visitors can inspect the website's HTML, CSS and JavaScript using browser developer tools. Any file committed under `courses/` and deployed or linked publicly can be accessed by visitors. Do not commit confidential, personal, restricted, or assessment materials that you are not authorised to share. A private GitHub repository does not make files served by a public GitHub Pages site private.

## Team workflow

- `main`: reviewed, deployable version.
- `dev`: integration branch for work in progress.
- `feature/<short-description>`: individual changes.
- Use pull requests into `dev`; merge `dev` into `main` after review.
- Give each teammate **Write** access only if they need to contribute. Keep repository administration with one owner.
