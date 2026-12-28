# Contributing

1. Pull the latest `dev` branch before starting.
2. Create a branch: `feature/course-code-short-description`.
3. Keep files inside the correct course and category folder.
4. Use descriptive file names: `unit-02-matrix-operations-notes.pdf`.
5. Avoid duplicate uploads and never overwrite another person's work without checking.
6. Open a pull request into `dev`, describe the change and ask a teammate to review.
7. After testing, the repository owner merges `dev` into `main`.

Before a pull request, generate both discovery indexes:

```bash
python scripts/build_resources_index.py
python scripts/build_projects_index.py
python -m http.server 8000 --directory website
```

Do not upload passwords, API keys, private student information, copyrighted material without permission, or restricted assessment content.
