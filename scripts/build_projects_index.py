import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PROJECTS_ROOT = ROOT / "website" / "projects"
OUTPUT = PROJECTS_ROOT / "project-index.json"

projects = []
for metadata_path in sorted(PROJECTS_ROOT.glob("*/project.json")):
    try:
        metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError) as error:
        print(f"Skipping {metadata_path}: {error}")
        continue

    detail_page = metadata.get("detailPage", "")
    if detail_page:
        detail_path = metadata_path.parent / detail_page
        if detail_path.exists():
            metadata["detailPage"] = detail_path.resolve().relative_to(PROJECTS_ROOT).as_posix()
        else:
            continue
    projects.append(metadata)

OUTPUT.write_text(json.dumps(projects, indent=2) + "\n", encoding="utf-8")
