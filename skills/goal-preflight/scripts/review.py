"""Build a standalone decision page or check a private answer file."""

import argparse
import base64
from hashlib import sha256
import json
from pathlib import Path
import re
import tempfile


ASSETS = Path(__file__).resolve().parents[1] / "assets"
REQUIRED = {"id", "topic", "question", "context", "yes", "no"}
OPTIONAL = {"kind", "source", "code", "detail", "followUp"}


def unique(pairs):
    data = dict(pairs)
    if len(data) != len(pairs):
        raise ValueError("Duplicate JSON key.")
    return data


def read(path):
    if not path.is_file() or path.is_symlink() or path.stat().st_size > 8 * 1024 * 1024:
        raise ValueError("Expected a regular local JSON file up to 8 MiB.")
    data = json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique)
    if not isinstance(data, dict):
        raise ValueError("Expected a JSON object.")
    return data


def load_questions(path):
    data = read(path)
    if set(data) != {"goal", "title", "questions"}:
        raise ValueError("Expected goal, title and questions.")
    goal, title, rows = data["goal"], data["title"], data["questions"]
    if not isinstance(goal, str) or not re.fullmatch(r"[a-z][a-z0-9-]{0,63}", goal):
        raise ValueError("Use a short lowercase goal slug.")
    if not isinstance(title, str) or not title.strip() or len(title) > 100:
        raise ValueError("Expected a short title.")
    if not isinstance(rows, list) or not 1 <= len(rows) <= 500:
        raise ValueError("Expected 1 to 500 questions.")
    seen = set()
    for row in rows:
        if not isinstance(row, dict) or not REQUIRED <= row.keys() <= REQUIRED | OPTIONAL:
            raise ValueError("Missing or unexpected question fields.")
        if any(not isinstance(v, str) or not v.strip() or len(v) > 4000 for v in row.values()):
            raise ValueError("Question fields must be nonempty strings up to 4000 characters.")
        key = row["id"]
        if not re.fullmatch(r"[A-Z][A-Z0-9]*-[0-9]+", key) or key in seen:
            raise ValueError("Use unique IDs like ITEM-01.")
        seen.add(key)
        if not row["question"].endswith("?") or row["yes"] == row["no"]:
            raise ValueError(f"{key}: write a question and two distinct outcomes.")
        if row.get("followUp") not in (None, "yes", "no"):
            raise ValueError(f"{key}: followUp must be yes or no.")
        row.setdefault("kind", "Question")
        canonical = json.dumps([goal, row], sort_keys=True).encode()
        row["revision"] = sha256(canonical).hexdigest()
    return data


def digest(content):
    return "sha256-" + base64.b64encode(sha256(content.encode()).digest()).decode()


def build(data, directory):
    html = (ASSETS / "index.html").read_text(encoding="utf-8")
    for name, filename in (("STYLE", "review.css"), ("SCRIPT", "review.js")):
        body = (ASSETS / filename).read_text(encoding="utf-8")
        html = html.replace("@" + name + "_HASH@", digest(body))
        html = html.replace("@" + name + "@", body)
    # Keep arbitrary text inert even inside the raw JSON script element.
    payload = json.dumps(data, ensure_ascii=False).replace("<", r"\u003c")
    html = html.replace("@DATA@", payload)
    if directory.is_symlink():
        raise ValueError("Refusing a linked review directory.")
    target = directory / "index.html"
    if target.is_symlink():
        raise ValueError("Refusing to replace a linked index.html.")
    if target.exists():
        with target.open("rb") as existing:
            if not existing.read(64).startswith(b"<!doctype html>\n<!-- goal-preflight -->"):
                raise ValueError("Refusing to replace an unrelated index.html.")
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=directory, delete=False) as out:
        out.write(html)
    Path(out.name).replace(target)
    print(f"Built index.html with {len(data['questions'])} questions.")


def check(data, export, only=None):
    if (set(export) != {"format", "goal", "answers"} or export["format"] != "preflight-v1"
            or export["goal"] != data["goal"] or not isinstance(export["answers"], dict)):
        raise ValueError("Wrong goal or answer format.")
    questions = {row["id"]: row for row in data["questions"]}
    answers = export["answers"]
    if not answers.keys() <= questions.keys() or (only and not set(only) <= questions.keys()):
        raise ValueError("Unknown decision ID. Reconcile the queue before continuing.")
    for answer in answers.values():
        if not isinstance(answer, dict) or set(answer) != {"revision", "choice", "comment"}:
            raise ValueError("Invalid answer fields.")
        if (answer["choice"] not in ("yes", "no", "comment", "")
                or not isinstance(answer["comment"], str) or len(answer["comment"]) > 2000
                or not isinstance(answer["revision"], str)):
            raise ValueError("Invalid answer value.")

    pending = []
    for key in only or questions:
        row = questions[key]
        answer = answers.get(key)
        if not answer:
            state = "unanswered"
        elif answer["revision"] != row["revision"]:
            state = "changed"
        elif answer["choice"] not in ("yes", "no"):
            state = "discussion" if answer["comment"] or answer["choice"] else "unanswered"
        elif row.get("followUp") == answer["choice"]:
            state = "follow-up"
        else:
            state = answer["choice"]
            if answer["comment"].strip():
                state += " (review comment)"
            print(f"{key}: {state}")
            continue
        pending.append(f"{key}: {state}")

    if pending:
        print("Blocked:", *pending, sep="\n")
        return 1
    print("Choices recorded. Review conditions and confirm the goal before execution.")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="mode", required=True)
    commands.add_parser("build").add_argument("questions", type=Path)
    gate = commands.add_parser("check")
    gate.add_argument("questions", type=Path)
    gate.add_argument("answers", type=Path)
    gate.add_argument("--only", nargs="+", metavar="ID")
    args = parser.parse_args()
    try:
        data = load_questions(args.questions)
        if args.mode == "build":
            if args.questions.name != "questions.json":
                raise ValueError("Use questions.json in a private review directory.")
            build(data, args.questions.parent)
            return 0
        return check(data, read(args.answers), args.only)
    except (OSError, UnicodeError, RecursionError):
        parser.error("Could not read or write the local review files.")
    except ValueError as error:
        parser.error(str(error))


if __name__ == "__main__":
    raise SystemExit(main())
