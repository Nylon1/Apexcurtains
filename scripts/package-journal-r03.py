"""Package existing R03 review proofs. No upload, storage activation or publication."""
from pathlib import Path
import json
import zipfile

root = Path('docs/apex-journal-r03')
validation = json.loads((root / 'creative-validation.json').read_text())
inventory = json.loads((root / 'article-inventory.json').read_text())
packages = []
for article in inventory:
    identity = article['id']
    for concept in ['cover', 'education', 'comparison', 'detail', 'question']:
        proofs = [p for p in validation['items'] if p['article'] == identity and p['concept'] == concept]
        assert len(proofs) == 5
        target = root / 'packages' / f'{identity}-{concept}-R03.zip'
        with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as archive:
            for proof in proofs:
                archive.write(root / 'proofs' / identity / proof['filename'], proof['filename'])
            archive.write(root / 'packages' / identity / f'eight-channel-briefs-{concept}.json', 'eight-channel-briefs.json')
            for filename in ['article-R03.md', 'manifest.json', 'README.txt']:
                archive.write(root / 'packages' / identity / filename, filename)
        assert target.stat().st_size < 4_500_000, target
        packages.append({'article': identity, 'concept': concept, 'file': target.name, 'bytes': target.stat().st_size, 'entries': 9})
(root / 'package-validation.json').write_text(json.dumps(packages, indent=2)+'\n')
print(f'Prepared {len(packages)} concept packages, each below 4.5 MB.')
