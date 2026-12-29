#!/usr/bin/env python3
"""
Read-only static auditor for Responsive & Adaptive UI anti-patterns.
Part of the responsive-and-adaptive-pro-max skill.

Usage:
    python audit_responsive.py <target_dir> [--strict]

Checks (.ts, .tsx, .css):
  - H_SCREEN:       h-screen / min-h-screen (prefer min-h-[100dvh])
  - OVERFLOW_STICKY: overflow-x-hidden in files that also use sticky positioning
  - OVERFLOW_X:     overflow-x-hidden (prefer overflow-x-clip)
  - RESIZE_LISTENER: window.addEventListener("resize") (prefer matchMedia / useViewport)
  - VIEWPORT_100VW: width using 100vw (horizontal scrollbar risk on Windows)
  - IMAGE_NO_SIZES: next/image `fill` prop without a `sizes=` attribute nearby
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path
from typing import List, NamedTuple


class Finding(NamedTuple):
    rel_path: str
    line_no: int
    rule: str
    severity: str
    message: str


EXTENSIONS = {".ts", ".tsx", ".css"}
SKIP_DIRS = {"node_modules", ".next", ".git", "dist", "build", "out"}

RE_H_SCREEN = re.compile(r"\b(?:min-h-screen|h-screen)\b")
RE_OVERFLOW_HIDDEN = re.compile(r"\boverflow-x-hidden\b|overflow-x\s*:\s*hidden")
RE_STICKY = re.compile(r"\bsticky\b|position\s*:\s*sticky")
RE_RESIZE_LISTENER = re.compile(
    r"addEventListener\s*\(\s*['\"]resize['\"]"
)
RE_100VW = re.compile(r"\bw-screen\b|\bw-\[100vw\]|\bwidth\s*:\s*100vw\b")
RE_IMAGE_TAG = re.compile(r"<Image\b[^>]*>", re.DOTALL)
RE_FILL_PROP = re.compile(r"(?<![\w-])fill(?:\s*=\s*\{?\s*true\s*\}?)?(?![\w-])")
RE_SIZES_PROP = re.compile(r"(?<![\w-])sizes\s*=")


def safe_target_dir(raw_path: str) -> Path:
    resolved = Path(raw_path).expanduser().resolve()
    if not resolved.exists() or not resolved.is_dir():
        raise ValueError(f"Target directory does not exist: {raw_path}")
    return resolved


def scan_file(file_path: Path, base_dir: Path) -> List[Finding]:
    findings: List[Finding] = []
    try:
        content = file_path.read_text(encoding="utf-8", errors="replace")
    except OSError:
        return findings

    rel = str(file_path.relative_to(base_dir)).replace("\\", "/")
    lines = content.splitlines()
    has_sticky = bool(RE_STICKY.search(content))

    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if stripped.startswith("//") or stripped.startswith("/*"):
            continue

        if RE_H_SCREEN.search(line):
            findings.append(
                Finding(
                    rel,
                    idx,
                    "H_SCREEN",
                    "WARN",
                    "Use min-h-[100dvh] instead of h-screen/min-h-screen to avoid iOS Safari jumps.",
                )
            )

        if RE_OVERFLOW_HIDDEN.search(line):
            if has_sticky:
                findings.append(
                    Finding(
                        rel,
                        idx,
                        "OVERFLOW_STICKY",
                        "ERROR",
                        "overflow-x-hidden used in a file with sticky positioning (breaks sticky!). Use overflow-x-clip.",
                    )
                )
            else:
                findings.append(
                    Finding(
                        rel,
                        idx,
                        "OVERFLOW_X",
                        "INFO",
                        "Prefer overflow-x-clip over overflow-x-hidden to protect descendant sticky elements.",
                    )
                )

        if RE_RESIZE_LISTENER.search(line):
            findings.append(
                Finding(
                    rel,
                    idx,
                    "RESIZE_LISTENER",
                    "WARN",
                    "Avoid raw resize listeners; subscribe to matchMedia boundary changes via useViewport().",
                )
            )

        if RE_100VW.search(line):
            findings.append(
                Finding(
                    rel,
                    idx,
                    "VIEWPORT_100VW",
                    "WARN",
                    "w-screen / 100vw can trigger horizontal overflow on desktop scrollbars; prefer w-full.",
                )
            )

    if file_path.suffix == ".tsx":
        for match in RE_IMAGE_TAG.finditer(content):
            tag = match.group(0)
            if RE_FILL_PROP.search(tag) and not RE_SIZES_PROP.search(tag):
                line_no = content.count("\n", 0, match.start()) + 1
                findings.append(
                    Finding(
                        rel,
                        line_no,
                        "IMAGE_NO_SIZES",
                        "WARN",
                        "next/image with `fill` is missing a `sizes` attribute (risks downloading oversized images on mobile).",
                    )
                )

    return findings


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Read-only responsive & adaptive static auditor."
    )
    parser.add_argument("target", help="Directory to scan (e.g. src)")
    parser.add_argument(
        "--strict",
        action="store_true",
        help="Exit with code 1 if any ERROR or WARN findings exist.",
    )
    args = parser.parse_args()

    try:
        target_dir = safe_target_dir(args.target)
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 2

    all_findings: List[Finding] = []
    scanned_files = 0

    for path in sorted(target_dir.rglob("*")):
        if not path.is_file() or path.is_symlink():
            continue
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        if path.suffix not in EXTENSIONS:
            continue
        scanned_files += 1
        all_findings.extend(scan_file(path, target_dir))

    for f in all_findings:
        print(f"{f.rel_path}:{f.line_no} [{f.severity}:{f.rule}] {f.message}")

    errors = sum(1 for f in all_findings if f.severity == "ERROR")
    warns = sum(1 for f in all_findings if f.severity == "WARN")
    infos = sum(1 for f in all_findings if f.severity == "INFO")

    print(
        f"\nScanned {scanned_files} file(s) — "
        f"{errors} error(s), {warns} warning(s), {infos} info."
    )

    if args.strict and (errors > 0 or warns > 0):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
