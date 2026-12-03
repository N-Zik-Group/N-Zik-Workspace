import json
import os
from html import escape
from pathlib import Path
from urllib.request import Request, urlopen


START = "<!-- project-contributors:start -->"
END = "<!-- project-contributors:end -->"


def contributors(repository):
    headers = {"User-Agent": "nzik-workspace-contributors"}
    if token := os.getenv("GH_TOKEN"):
        headers["Authorization"] = f"Bearer {token}"

    url = f"https://api.github.com/repos/{repository}/contributors?per_page=100"
    seen = set()
    while url:
        with urlopen(Request(url, headers=headers), timeout=25) as response:
            for user in json.load(response):
                if user["type"] == "User" and user["id"] not in seen:
                    seen.add(user["id"])
                    yield user
            url = next(
                (part.split(">")[0].strip()[1:] for part in response.headers.get("Link", "").split(",")
                 if 'rel="next"' in part),
                None,
            )


def render_grid(users):
    rows = []
    for user in users:
        name, profile, avatar = (escape(user[key]) for key in ("login", "html_url", "avatar_url"))
        rows.append(f'<a href="{profile}"><img src="{avatar}" width="54" height="54" alt="{name}" title="{name}" /></a>')
    if not rows:
        raise SystemExit("No contributors returned")
    return '<p align="center">\n' + "\n".join(rows) + "\n</p>"


def replace_grid(readme, grid):
    before, _, remaining = readme.partition(START)
    _, _, after = remaining.partition(END)
    if readme.count(START) != 1 or readme.count(END) != 1 or END not in remaining:
        raise ValueError("Expected one pair of project contributor markers")
    return f"{before}{START}\n{grid}\n{END}{after}"


if __name__ == "__main__":
    path = Path("README.md")
    readme = path.read_text(encoding="utf-8")
    updated = replace_grid(readme, render_grid(contributors(os.environ["GITHUB_REPOSITORY"])))
    if updated != readme:
        path.write_text(updated, encoding="utf-8", newline="\n")
