# Contributing

## Before starting

1. Pull the latest `main` or `dev` branch.
2. Create a branch using `feature/<course-or-page>-<short-description>`.
3. Inspect the affected website and course folders before editing.
4. Keep course files, website pages, and project source files in their existing categories.

## File organisation

- Use one course folder per course code.
- Use `notes/`, `lecture-slides/`, `assignments/`, `question-papers/`, `code/`, and `references/` where applicable.
- Use descriptive names such as `unit-02-matrix-operations-notes.pdf`.
- Avoid generic names such as `final.pdf`, `new-file.pdf`, or `scan001.pdf`.
- Do not add unrelated files to `website/assets/`.
- Keep individual project demonstrations inside `website/projects/`.

## Testing changes

Before opening a pull request:

1. Run `python scripts/build_resources_index.py`.
2. Serve `website/` with `python -m http.server 8000`.
3. Test Home, Courses, Projects, Resources, and Team 15 navigation.
4. Test course detail links and every changed project interaction.
5. Test the mobile layout and light/dark theme.
6. Check browser console output and broken links.

## Submitting changes

- Open a pull request with a clear summary and screenshots for visual changes.
- Ask a teammate to review the change.
- Do not merge until the deployment workflow passes.
- Never commit passwords, API keys, private student information, or restricted assessment material.

Before a pull request, generate both discovery indexes:

```bash
python scripts/build_resources_index.py
python scripts/build_projects_index.py
python -m http.server 8000 --directory website
```

Do not upload passwords, API keys, private student information, copyrighted material without permission, or restricted assessment content.
