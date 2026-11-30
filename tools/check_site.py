#!/usr/bin/env python3
"""Static checks for this site. Standard library only, no build step.

Run it from the repository root:

    python3 tools/check_site.py

Three things get checked, because all three have broken silently before:

  1. Every data-i18n key used in the HTML exists in the English table.
  2. Every other language has the same keys as English.
  3. Every local href resolves: the file exists, and a #fragment matches
     an id in that file.

Exits non-zero and prints each problem if anything fails.
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
I18N = ROOT / "assets" / "js" / "i18n.js"

I18N_ATTRS = ("data-i18n", "data-i18n-html", "data-i18n-placeholder")


def html_files() -> list[Path]:
    return sorted(p for p in ROOT.rglob("*.html") if ".git" not in p.parts)


# ---------- the translation tables ----------


def read_translations() -> dict[str, set[str]]:
    """Pull {lang: {keys}} out of i18n.js by tracking brace depth.

    The file is hand-written JavaScript, so this is deliberately dumb: it
    only looks for `lang: {` at depth 1 and `'some.key':` at depth 2.
    """
    source = I18N.read_text(encoding="utf-8")
    start = source.index("const translations = {")
    body = source[start:]

    tables: dict[str, set[str]] = {}
    lang: str | None = None
    depth = 0

    for line in body.splitlines():
        stripped = line.strip()

        if depth == 1:
            opened = re.match(r"([a-z-]+)\s*:\s*\{", stripped)
            if opened:
                lang = opened.group(1)
                tables[lang] = set()
        elif depth == 2 and lang:
            key = re.match(r"'([^']+)'\s*:", stripped)
            if key:
                tables[lang].add(key.group(1))

        depth += stripped.count("{") - stripped.count("}")
        if depth <= 0:
            break

    return tables


# ---------- the HTML ----------


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.keys: set[str] = set()
        self.ids: set[str] = set()
        self.links: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {name: value for name, value in attrs}

        for attr in I18N_ATTRS:
            if values.get(attr):
                self.keys.add(values[attr])

        if values.get("id"):
            self.ids.add(values["id"])

        href = values.get("href")
        if tag == "a" and href:
            self.links.append(href)


def parse(path: Path) -> PageParser:
    page = PageParser()
    page.feed(path.read_text(encoding="utf-8"))
    return page


# ---------- the checks ----------


def check_i18n(pages: dict[Path, PageParser], problems: list[str]) -> None:
    tables = read_translations()

    if "en" not in tables:
        problems.append("i18n.js: no English table found")
        return

    english = tables["en"]

    for path, page in pages.items():
        for key in sorted(page.keys - english):
            problems.append(f"{path.relative_to(ROOT)}: uses i18n key '{key}', which English does not define")

    for lang, keys in sorted(tables.items()):
        if lang == "en":
            continue
        for key in sorted(english - keys):
            problems.append(f"i18n.js: '{lang}' is missing '{key}'")
        for key in sorted(keys - english):
            problems.append(f"i18n.js: '{lang}' defines '{key}', which English does not")


def check_links(pages: dict[Path, PageParser], problems: list[str]) -> None:
    for path, page in pages.items():
        here = path.relative_to(ROOT)

        for href in page.links:
            if re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", href) or href.startswith("//"):
                continue  # http, mailto, tel: someone else's problem

            target, _, fragment = href.partition("#")

            if not target:
                if fragment and fragment not in page.ids:
                    problems.append(f"{here}: '{href}' points at no element on this page")
                continue

            resolved = (path.parent / target).resolve()
            if not resolved.exists():
                problems.append(f"{here}: '{href}' points at a file that does not exist")
                continue

            if fragment and resolved.suffix == ".html":
                other = pages.get(resolved) or parse(resolved)
                if fragment not in other.ids:
                    problems.append(f"{here}: '{href}' points at no element in {target}")


def main() -> int:
    pages = {path: parse(path) for path in html_files()}
    problems: list[str] = []

    check_i18n(pages, problems)
    check_links(pages, problems)

    if problems:
        print(f"{len(problems)} problem(s):\n")
        for problem in problems:
            print(f"  {problem}")
        return 1

    print(f"{len(pages)} page(s) checked: i18n keys and local links are consistent.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
