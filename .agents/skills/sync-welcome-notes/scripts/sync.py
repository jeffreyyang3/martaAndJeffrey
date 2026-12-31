"""Read the Sheets values array as JSON on stdin. Preview unless --apply is set."""
import argparse
import json
import os
from pathlib import Path
import sys
import tempfile
import unicodedata

GUESTS = Path(__file__).resolve().parents[4] / "src/data/guests.json"
HEADER = ["First Name", "Last Name", "Welcome Note"]


def key(name):
    return " ".join(unicodedata.normalize("NFC", name).split())


def plan(guests, rows, include_placeholders=False):
    if not isinstance(rows, list) or not rows or rows[0] != HEADER:
        raise ValueError(f"Expected header {HEADER}")
    names = {key(name): name for name in guests}
    if not names or len(names) != len(guests):
        raise ValueError("Empty or ambiguous site guest list")
    seen, changes, errors = set(), {}, []
    placeholders = 0
    for number, row in enumerate(rows[1:], 2):
        if isinstance(row, list) and all(cell == "" for cell in row):
            continue
        if (not isinstance(row, list) or len(row) != 3 or
                not all(isinstance(cell, str) and cell.strip() for cell in row)):
            errors.append(f"Row {number} needs two names and a nonblank text note")
            continue
        first, last, note = row
        full = key(first + " " + last)
        if full not in names or full in seen:
            issue = "Duplicate" if full in seen else "Unknown"
            errors.append(f"{issue} guest at row {number}: {full}")
            continue
        seen.add(full)
        name = names[full]
        if key(note).casefold().startswith("placeholder welcome for "):
            if key(note) != "Placeholder welcome for " + full:
                errors.append(f"Placeholder mismatch at row {number}")
                continue
            placeholders += 1
            if not include_placeholders:
                continue
        if guests[name]["welcomeNote"] != note:
            changes[name] = note
    for missing in sorted(names.keys() - seen):
        errors.append(f"Missing guest: {missing}")
    if errors:
        raise ValueError("\n".join(errors))
    return changes, placeholders


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true")
    parser.add_argument("--include-placeholders", action="store_true",
                        help="Allow sheet placeholders to replace existing notes")
    args = parser.parse_args()
    guests = json.loads(GUESTS.read_text(encoding="utf-8"))
    changes, placeholders = plan(guests, json.load(sys.stdin), args.include_placeholders)
    print(f"{len(guests)} matched, {placeholders} sheet placeholders, {len(changes)} changes")
    for name in changes:
        print(name)
    if not args.apply or not changes:
        return
    for name, note in changes.items():
        guests[name]["welcomeNote"] = note
    with tempfile.NamedTemporaryFile(dir=GUESTS.parent, delete=False) as tmp:
        path = Path(tmp.name)
    try:
        path.write_text(json.dumps(guests, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        path.chmod(GUESTS.stat().st_mode)
        os.replace(path, GUESTS)
    finally:
        path.unlink(missing_ok=True)


if __name__ == "__main__":
    try:
        main()
    except ValueError as error:
        sys.exit(str(error))
