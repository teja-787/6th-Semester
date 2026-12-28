# TEAM 15 — 6th Semester Academic Hub

TEAM 15 is a public academic and technical project platform for the sixth-semester work of P Teja Prakash Royal and Aparna S at Amrita Vishwa Vidyapeetham.

- Live website: https://teja-787.github.io/6th-Semester/
- Repository: https://github.com/teja-787/6th-Semester
- Deployment: GitHub Pages using GitHub Actions
- Authentication: Not used

## Website

The site provides a responsive horizontal navigation bar for:

- Home
- Courses
- Projects
- Resources
- About Us
- Team 15
- Light/dark theme

The shared navigation is implemented in `website/assets/js/site-shell.js`. Course accents, project cards, team information, copyright year, and theme preference remain consistent across pages.

## Courses

| Code | Course | Accent |
| --- | --- | --- |
| 23MAT313 | Mathematics for Intelligent Systems 6 | Indigo |
| 23AID111 | Object Oriented Programming | Blue |
| 23PHY114 | Computational Mechanics 2 | Teal |
| 23AID201 | Modelling, Simulation & Analysis | Violet |
| 23CHY115 | Introduction to Materials Informatics | Emerald |
| 23AID213 | Operating Systems | Orange |
| 23AID215 | User Interface Design | Pink |
| 23AID204 | Advanced Data Structures & Algorithm Analysis | Cyan |
| 23AID212 | Introduction to IoT | Amber |

Each course has a course catalogue card and a course detail page with introductory material, concepts, examples, practice questions, learning resources and a related project.

## Projects

The project gallery contains nine course demonstrations:

- Neuro-Symbolic Reasoning Playground
- Java Library Management System
- Beam Analysis using FEM
- Mass-Spring-Damper Simulator
- MD-HIT Materials Property Explorer
- Operating Systems Simulator
- Student Task Planner
- Data Structures and Algorithm Visualisation Lab
- Smart Room IoT Traffic-style monitoring simulation

The project catalogue is generated from `project.json` metadata files using `scripts/build_projects_index.py`. Project metadata can include title, course code, status, technologies, cover image, detail page, source directory and documentation.

## Automatic resource discovery

GitHub Actions runs `scripts/build_resources_index.py` before upload. It scans nested course folders and generates `website/resources-index.json`.

Supported files include PDFs, presentations, documents, spreadsheets, text and CSV files, images, Java, Python, C/C++, MATLAB, JavaScript, HTML, CSS and JSON files. Generated files and README indexes are excluded. Empty courses remain visible with a zero-resource state.

Do not edit the generated resource index by hand.

## Automatic project discovery

GitHub Actions runs `scripts/build_projects_index.py` before upload. Existing project pages can be linked through a nearby `project.json` metadata file. The generated `website/projects/project-index.json` is not an authentication or source-control boundary.

## Repository structure

```text
.github/workflows/deploy.yml
scripts/
  build_resources_index.py
  build_projects_index.py
website/
  index.html
  courses.html
  course.html
  resources.html
  courses.json
  assets/
    css/
    js/
    images/
      branding/
      projects/
      team/
  courses/
  projects/
docs/
CONTRIBUTING.md
ASSET_CREDITS.md
```

## Run locally

The website loads JSON with `fetch`, so use a local HTTP server:

```bash
cd website
python -m http.server 8000
```

Visit `http://localhost:8000/`.

Generate build indexes locally:

```bash
python scripts/build_resources_index.py
python scripts/build_projects_index.py
```

## Add course resources

Place files in the matching course folder:

```text
website/courses/<course-folder>/notes/
website/courses/<course-folder>/lecture-slides/
website/courses/<course-folder>/assignments/
website/courses/<course-folder>/question-papers/
website/courses/<course-folder>/code/
website/courses/<course-folder>/references/
```

Use [docs/naming-conventions.md](docs/naming-conventions.md). Avoid duplicate uploads and never publish restricted or copyrighted material without permission.

## Team

- P Teja Prakash Royal - CB.AI.U4AIM24136
- Aparna S - CB.AI.U4AIM24104

Team photos are optional. Placeholder initials should remain until authorised photographs are supplied.

## Images and branding

No official Amrita logo or Amma photograph is stored in the repository unless an authorised asset is explicitly added. Do not recreate or alter the official logo.

The original Team 15 monogram and project illustration SVG assets are documented in [ASSET_CREDITS.md](ASSET_CREDITS.md).

## Materials Informatics status

The Materials Property Explorer is based on the MD-HIT methodology described by Li et al. in `MD-HIT: Machine learning for material property prediction with dataset redundancy control`, DOI `10.1038/s41524-024-01426-z`.

The current website provides an educational sample dataset and a transparent greedy-selection scaffold. It does not contain measured experimental results, a complete pretrained MatScholar model, XRD/OFM datasets or original paper result numbers. Those unavailable items are labelled instead of being fabricated.

## GitHub Pages deployment

GitHub Actions deploys the `website/` directory on every push to `main`.

1. Push changes to `main`.
2. Open the repository Actions tab.
3. Confirm the Deploy Semester Hub workflow completed.
4. Open https://teja-787.github.io/6th-Semester/.

Do not require Supabase, backend services or environment secrets for the static website.

## Static-site limitations

All HTML, CSS, JavaScript and public course files can be inspected and downloaded. GitHub Pages does not provide private file storage or authentication. For confidential materials, use private storage or a backend with authorisation controls.

## Contributing

Follow [CONTRIBUTING.md](CONTRIBUTING.md), [docs/team-guidelines.md](docs/team-guidelines.md), and [docs/naming-conventions.md](docs/naming-conventions.md).
