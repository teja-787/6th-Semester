# Team 15 — 6th Semester Academic Hub

A public academic and project platform for Team 15 at Amrita Vishwa Vidyapeetham. The website contains the semester course catalogue, introductory learning notes, repository resources, and nine working course demonstrations.

- Live website: https://teja-787.github.io/6th-Semester/
- Repository: https://github.com/teja-787/6th-Semester
- Deployment: GitHub Pages with GitHub Actions
- Authentication: Not used

## Navigation

The sticky navigation is shared across every page:

| Section | Purpose |
| --- | --- |
| Home | Platform introduction and Team 15 member profiles |
| Courses | Searchable catalogue of all nine semester courses |
| Projects | Nine course demonstrations and individual project pages |
| Resources | Course fundamentals and repository files |
| Team 15 | Team member names and student IDs |
| Theme | Light/dark preference toggle |

## Courses

| Code | Course |
| --- | --- |
| 23MAT313 | Mathematics for Intelligent Systems 6 |
| 23AID111 | Object Oriented Programming |
| 23PHY114 | Computational Mechanics 2 |
| 23AID201 | Modelling, Simulation and Analysis |
| 23CHY115 | Introduction to Materials Informatics |
| 23AID213 | Operating Systems |
| 23AID215 | User Interface Design |
| 23AID204 | Advanced Data Structures and Algorithm Analysis |
| 23AID212 | Introduction to IoT |

Course pages provide an introduction, fundamentals, important concepts, examples, practice questions, learning resources, official source links, and a related demonstration.

## Projects

| Course | Working demonstration |
| --- | --- |
| 23MAT313 | Neuro-Symbolic Reasoning Playground |
| 23AID111 | Library Management System |
| 23PHY114 | Beam Analysis using Finite Element Methods |
| 23AID201 | Mass-Spring-Damper Simulator |
| 23CHY115 | Materials Property Explorer |
| 23AID213 | CPU Scheduling and Memory Paging Simulator |
| 23AID215 | Student Productivity Dashboard |
| 23AID204 | Data Structures and Algorithm Visualisation Lab |
| 23AID212 | Smart Room IoT Monitoring Simulator |

## Repository structure

```text
6th-Semester/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── docs/
│   ├── naming-conventions.md
│   └── team-guidelines.md
├── scripts/
│   └── build_resources_index.py
└── website/
    ├── index.html
    ├── courses.html
    ├── course.html
    ├── resources.html
    ├── courses.json
    ├── assets/
    │   ├── css/
    │   └── js/
    ├── courses/
    │   ├── 23MAT313-Mathematics-for-Intelligent-Systems/
    │   ├── 23AID111-Object-Oriented-Programming/
    │   ├── 23PHY114-Computational-Mechanics-2/
    │   ├── 23AID201-Modelling-Simulation-Analysis/
    │   ├── 23CHY115-Introduction-to-Materials-Informatics/
    │   ├── 23AID213-Operating-Systems/
    │   ├── 23AID215-User-Interface-Design/
    │   ├── 23AID204-Advanced-Data-Structures-Algorithm-Analysis/
    │   └── 23AID212-Introduction-to-IoT/
    └── projects/
```

## Run locally

The course catalogue is loaded with `fetch`, so serve the `website` directory through an HTTP server:

```bash
cd website
python -m http.server 8000
```

Open `http://localhost:8000/`.

To regenerate the resource index while developing:

```bash
python scripts/build_resources_index.py
```

The generated `website/resources-index.json` is ignored by Git. GitHub Actions generates it before deployment.

## Adding course resources

Place files inside the matching course folder and category folder:

```text
website/courses/<course-code-and-name>/notes/
website/courses/<course-code-and-name>/lecture-slides/
website/courses/<course-code-and-name>/assignments/
website/courses/<course-code-and-name>/question-papers/
website/courses/<course-code-and-name>/code/
website/courses/<course-code-and-name>/references/
```

Use the naming conventions in [docs/naming-conventions.md](docs/naming-conventions.md). Avoid duplicate uploads and do not overwrite another contributor's file.

The resource scanner ignores README files and discovers supported files from each course directory automatically.

## Adding website content

- Update course cards in `website/courses.json`.
- Update course fundamentals and examples in `website/assets/js/course.js`.
- Add or update project cards in `website/projects/index.html`.
- Keep shared navigation, active states, mobile menu, footer year and theme handling in `website/assets/js/site-shell.js`.
- Add member photos at `website/assets/images/team/teja.jpg` and `website/assets/images/team/aparna.jpg`.
- Keep project detail pages inside `website/projects/`.

If a team photo is not available, the existing initials-based placeholder should remain. Do not add an invented photograph.

## GitHub Pages deployment

GitHub Actions deploys the `website/` directory on every push to `main`.

1. Push the changes to `main`.
2. Open the repository's Actions tab.
3. Confirm the Deploy Semester Hub workflow completed.
4. Open https://teja-787.github.io/6th-Semester/.

The workflow must remain configured with Pages permissions and the `website` directory as the upload path.

## Team

- P Teja Prakash Royal - CB.AI.U4AIM24136
- Aparna S - CB.AI.U4AIM24104

## Static website limitation

This is a public GitHub Pages website with no authentication or private storage. Files committed under `website/` are publicly downloadable. Do not upload passwords, API keys, private student information, restricted assessments, or copyrighted material without permission.

## Contributing

Follow [CONTRIBUTING.md](CONTRIBUTING.md), [docs/team-guidelines.md](docs/team-guidelines.md), and [docs/naming-conventions.md](docs/naming-conventions.md).
