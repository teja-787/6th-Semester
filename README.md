# TEAM 15 - 6th Semester Academic Hub

A public academic and technical project platform for P Teja Prakash Royal and Aparna S at Amrita Vishwa Vidyapeetham.

- Live website: https://teja-787.github.io/6th-Semester/
- Repository: https://github.com/teja-787/6th-Semester
- Deployment: GitHub Pages using GitHub Actions
- Authentication: Not used

## Website navigation

The shared horizontal navigation links to Home, Courses, Projects, Resources, About Us, Team 15, and a persistent light/dark theme toggle.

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

## Projects

The project gallery includes:

- Neuro-Symbolic Reasoning Playground
- Java Library Management System
- Beam Analysis using FEM
- Mass-Spring-Damper Simulator
- MD-HIT Materials Property Explorer
- Operating Systems Simulator
- Student Task Planner
- Data Structures and Algorithm Visualisation Lab
- Adaptive IoT Traffic Management Simulator

Project cards are generated from project metadata through `scripts/build_projects_index.py`.

## Automatic resource discovery

`scripts/build_resources_index.py` scans nested course folders and generates `website/resources-index.json` during GitHub Actions deployment.

Supported resource types include PDF, PPT/PPTX, DOC/DOCX, XLS/XLSX, TXT, CSV, images, Java, Python, C/C++, MATLAB, JavaScript, HTML, CSS and JSON. README and generated index files are excluded.

Do not edit the generated resource index by hand.

## Automatic project discovery

`scripts/build_projects_index.py` discovers nearby `project.json` metadata files and generates `website/projects/project-index.json` before upload. The generated catalogue is not an authentication or source-control boundary.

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

Generate the discovery indexes from the repository root:

```bash
python scripts/build_resources_index.py
python scripts/build_projects_index.py
```

Generated indexes are ignored by Git and are created again during deployment.

## Resources

Place course files inside the matching course folder and category folder:

```text
website/courses/<course-folder>/notes/
website/courses/<course-folder>/lecture-slides/
website/courses/<course-folder>/assignments/
website/courses/<course-folder>/question-papers/
website/courses/<course-folder>/code/
website/courses/<course-folder>/references/
```

Follow [docs/naming-conventions.md](docs/naming-conventions.md). Do not upload passwords, API keys, private student information or restricted copyrighted material.

## Team

- P Teja Prakash Royal - CB.AI.U4AIM24136
- Aparna S - CB.AI.U4AIM24104

Team photos are placeholders until authorised photographs are supplied.

## Images and branding

No official Amrita logo or Amma photograph is stored unless an authorised asset is supplied. The Team 15 monogram and project illustrations are original repository assets documented in [ASSET_CREDITS.md](ASSET_CREDITS.md).

## Materials Informatics status

The Materials Property Explorer uses an educational sample dataset and a transparent greedy-selection scaffold informed by the MD-HIT paper (DOI: https://doi.org/10.1038/s41524-024-01426-z).

It does not claim original paper results or fabricate Materials Project data, pretrained MatScholar embeddings, XRD/OFM datasets or measured experiments. Unavailable data and model components are labelled rather than presented as results.

## GitHub Pages deployment

GitHub Actions scans resources and projects and deploys the `website/` directory on pushes to `main`.

1. Push changes to `main`.
2. Open the repository Actions tab.
3. Confirm the Deploy Semester Hub workflow completed.
4. Open https://teja-787.github.io/6th-Semester/.

Do not require Supabase, backend services or environment secrets for the static website.

## Static-site limitations

All deployed HTML, CSS, JavaScript and public course files can be inspected and downloaded. GitHub Pages does not provide private file storage or authentication. Use private storage or a backend with authorisation controls for confidential materials.

## Contributing

Follow [CONTRIBUTING.md](CONTRIBUTING.md), [docs/team-guidelines.md](docs/team-guidelines.md), and [docs/naming-conventions.md](docs/naming-conventions.md).
