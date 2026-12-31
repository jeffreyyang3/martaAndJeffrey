"""Verify a root-relative wedding site build and its offline cache."""
import base64
import hashlib
import html
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

root = Path(sys.argv[1])
instant = datetime.fromisoformat(sys.argv[2].replace("Z", "+00:00"))
iso = instant.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")
pacific = instant.astimezone(ZoneInfo("America/Los_Angeles")).strftime("%b %-d, %Y, %-I:%M %p %Z")
worker = (root / "service-worker.js").read_text()
manifest = dict(json.loads(re.search(r"^const FILES = (.*);$", worker, re.M)[1]))
pages = list(root.rglob("*.html"))
for page in pages:
    content = page.read_text()
    marker = f'Last commit<br><time datetime="{iso}">{pacific}</time>'
    if content.count(marker) != 2:
        sys.exit(f"Check sidebar timestamps in {page}")
    route = page.relative_to(root).as_posix().removesuffix("index.html")
    digest = base64.b64encode(hashlib.sha256(page.read_bytes()).digest()).decode()
    if manifest.get(route) != "sha256-" + digest:
        sys.exit(f"Stale offline entry for {page}")

guests = json.loads(Path("src/data/guests.json").read_text())
welcome = (root / "welcome/index.html").read_text()
notes = json.loads(html.unescape(re.search(r'data-notes="([^"]*)"', welcome)[1]))
if sorted(notes) != sorted([name, g["welcomeNote"]] for name, g in guests.items()):
    sys.exit("Generated welcome notes differ from guest data")
print(f"Verified {len(notes)} notes and {len(pages)} pages at {pacific}")
