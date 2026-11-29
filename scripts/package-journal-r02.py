"""Package existing review proofs only. Does not publish or upload assets."""
import json
import zipfile
from pathlib import Path

root = Path("docs/apex-journal-r02")
validation = json.loads((root / "creative-validation.json").read_text())
packages = []
for number in range(1, 6):
    article = f"AJ-000{number}"
    for concept in ["cover", "education", "comparison", "detail", "question"]:
        proofs = [p for p in validation["items"] if p["article"] == article and p["concept"] == concept]
        assert len(proofs) == 5
        target = root / "packages" / f"{article}-{concept}-R02.zip"
        with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as archive:
            for proof in proofs:
                archive.write(root / "proofs" / article / proof["filename"], proof["filename"])
            archive.write(root / "packages" / article / f"eight-channel-briefs-{concept}.json", "eight-channel-briefs.json")
            for filename in ["article-R02.md", "manifest.json", "README.txt"]:
                archive.write(root / "packages" / article / filename, filename)
        assert target.stat().st_size < 4_500_000, f"Response limit exceeded: {target}"
        packages.append({"article": article, "concept": concept, "file": target.name, "bytes": target.stat().st_size, "entries": 9})
(root / "package-validation.json").write_text(json.dumps(packages, indent=2) + "\n")
print(f"Prepared {len(packages)} concept packages, each below 4.5 MB.")
