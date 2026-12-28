import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
COURSE_ROOT = ROOT / "website" / "courses"
OUTPUT = ROOT / "website" / "resources-index.json"

SUPPORTED_EXTENSIONS = {
    ".pdf", ".ppt", ".pptx", ".doc", ".docx", ".xls", ".xlsx",
    ".txt", ".md", ".csv", ".png", ".jpg", ".jpeg", ".webp", ".svg",
    ".java", ".py", ".c", ".cpp", ".h", ".m", ".js", ".html", ".css", ".json"
}
IGNORED_NAMES = {"readme.md", "resources-index.json", "project.json"}

index = {}
for course_dir in sorted(COURSE_ROOT.iterdir()):
    if not course_dir.is_dir() or not course_dir.name[:2].isdigit():
        continue

    course_code = course_dir.name.split("-", 1)[0]
    resources = []
    for path in sorted(course_dir.rglob("*")):
        if not path.is_file() or path.name.lower() in IGNORED_NAMES:
            continue
        if path.suffix.lower() not in SUPPORTED_EXTENSIONS:
            continue
        relative = path.relative_to(ROOT / "website").as_posix()
        category = path.parent.name.replace("-", " ").title()
        resources.append({
            "title": path.stem.replace("-", " ").replace("_", " ").title(),
            "category": category,
            "path": relative,
        })
    index[course_code] = resources

OUTPUT.write_text(json.dumps(index, indent=2) + "\n", encoding="utf-8")
