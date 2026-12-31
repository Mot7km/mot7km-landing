#!/usr/bin/env python3
"""
Read-only static auditor (v2.1 — 13 rules) for Responsive & Adaptive UI anti-patterns.
Part of the responsive-and-adaptive-pro-max skill.

Usage:
    python audit_responsive.py <target_dir> [--strict] [--strict-info]

Add `// responsive-audit-ignore` on a line to intentionally suppress a rule.

Checks (.ts, .tsx, .css):
  ERRORS:
    - OVERFLOW_STICKY:         overflow-x-hidden in a file that also uses sticky positioning
  WARNINGS (fail `--strict`):
    - H_SCREEN:                h-screen / min-h-screen (prefer min-h-[100svh] / min-h-[100dvh])
    - RESIZE_LISTENER:         window.addEventListener("resize") (prefer matchMedia / useViewport)
    - VIEWPORT_100VW:          w-screen / 100vw (horizontal scrollbar risk on Windows)
    - IMAGE_NO_SIZES:          next/image `fill` prop without a `sizes=` attribute
    - DEPRECATED_IMG_PRIORITY: next/image deprecated `priority` prop (use loading="eager" fetchPriority="high")
    - MOBILE_INPUT_ZOOM:       text input/select/textarea using text-xs/text-sm without text-base on mobile
    - UNCLAMPED_STICKY_HEIGHT: hardcoded tall height h-[650px..999px] inside a file with sticky positioning
    - RAW_WINDOW_WIDTH:        inline `typeof window !== ... window.innerWidth` ternary in JSX render
    - CALC_MISSING_SPACES:     calc(...) binary `+`/`-` missing spaces (or `_` in Tailwind arbitrary classes)
  INFO (advisory; fail `--strict-info`):
    - OVERFLOW_X:              overflow-x-hidden (prefer overflow-x-clip)
    - PHYSICAL_RTL_CLASS:      physical ml-/mr-/pl-/pr-/text-left/text-right (prefer logical ms-/me-/ps-/pe-/text-start/text-end)
    - SMALL_TAP_TARGET:        interactive button/link with tiny fixed box (w-6/w-7/w-8 or h-1.5) lacking min-h-[40..44px]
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

RE_IGNORE = re.compile(r"responsive-audit-ignore")
RE_H_SCREEN = re.compile(r"\b(?:min-h-screen|h-screen)\b")
RE_OVERFLOW_HIDDEN = re.compile(r"\boverflow-x-hidden\b|overflow-x\s*:\s*hidden")
RE_STICKY = re.compile(r"\bsticky\b|position\s*:\s*sticky")
RE_RESIZE_LISTENER = re.compile(r"addEventListener\s*\(\s*['\"]resize['\"]")
RE_100VW = re.compile(r"\bw-screen\b|\bw-\[100vw\]|\bwidth\s*:\s*100vw\b")
RE_RAW_WINDOW_WIDTH = re.compile(
    r"typeof\s+window\s*!==\s*['\"]undefined['\"][^;\n]*window\.innerWidth"
)
RE_UNCLAMPED_TALL_H = re.compile(r"(?<![\w-])h-\[(?:6[5-9]\d|[7-9]\d\d)px\]")

RE_TAG_START = re.compile(r"<(Image|input|select|textarea|button|a)\b")
RE_FILL_PROP = re.compile(r"(?<![\w-])fill(?:\s*=\s*\{?\s*true\s*\}?)?(?![\w-])")
RE_SIZES_PROP = re.compile(r"(?<![\w-])sizes\s*=")
RE_PRIORITY_PROP = re.compile(r"(?<![\w-])priority(?:\s*=\s*\{?\s*true\s*\}?)?(?![\w-])")

RE_NON_TEXT_INPUT = re.compile(
    r"type\s*=\s*['\"](?:checkbox|radio|color|file|range|hidden|submit|button)['\"]"
)
RE_SMALL_TEXT_MOBILE = re.compile(r"(?<![a-z0-9:-])text-(?:xs|sm)(?![\w-])")
RE_BASE_TEXT_MOBILE = re.compile(r"(?<![a-z0-9:-])text-(?:base|lg|xl|2xl)(?![\w-])")

RE_PHYSICAL_RTL = re.compile(
    r"(?<![\w:-])(?:ml|mr|pl|pr)-(?:\d|\[)|(?<![\w:-])text-(?:left|right)(?![\w-])"
)
RE_TINY_BOX = re.compile(
    r"(?<![\w:-])(?:h-1\.5|w-6\s+h-6|w-7\s+h-7|w-8\s+h-8|h-6\s+w-6|h-7\s+w-7|h-8\s+w-8)(?![\w-])"
)
RE_SAFE_MIN_TARGET = re.compile(
    r"min-h-\[(?:3[8-9]|4\d)px\]|min-w-\[(?:3[8-9]|4\d)px\]|min-h-1[01]"
)
RE_CALC_START = re.compile(r"\bcalc\(")
RE_CSS_CUSTOM_PROP = re.compile(r"--[a-zA-Z0-9-]+")
RE_UNSPACED_CALC_LEFT = re.compile(
    r"(?:[0-9%]|px|rem|em|vh|vw|svh|dvh|lvh|cqi|ch|VAR|\))[+-]"
)
RE_UNSPACED_CALC_RIGHT = re.compile(
    r"(?:[0-9%]|px|rem|em|vh|vw|svh|dvh|lvh|cqi|ch|VAR|\))[\s_]+[+-](?:[0-9.(]|VAR)"
)


def iter_calc_expressions(line: str):
    """Yields inner bodies of balanced `calc(...)` expressions on a line."""
    n = len(line)
    for m in RE_CALC_START.finditer(line):
        i = m.end()
        depth = 1
        while i < n and depth > 0:
            if line[i] == "(":
                depth += 1
            elif line[i] == ")":
                depth -= 1
            i += 1
        if depth == 0:
            yield line[m.end() : i - 1]


def has_unspaced_calc_operator(calc_body: str) -> bool:
    """Returns True if a binary + or - inside calc(...) lacks surrounding spaces (or Tailwind `_`)."""
    masked = RE_CSS_CUSTOM_PROP.sub("VAR", calc_body)
    return bool(
        RE_UNSPACED_CALC_LEFT.search(masked) or RE_UNSPACED_CALC_RIGHT.search(masked)
    )


def iter_jsx_opening_tags(content: str):
    """Yields (tag_name, tag_source, start_offset) respecting nested `{...}` and quotes."""
    n = len(content)
    for m in RE_TAG_START.finditer(content):
        tag_name = m.group(1)
        i = m.end()
        brace_depth = 0
        quote = None
        while i < n:
            ch = content[i]
            if quote:
                if ch == "\\" and i + 1 < n:
                    i += 2
                    continue
                if ch == quote:
                    quote = None
            else:
                if ch in ("'", '"', "`"):
                    quote = ch
                elif ch == "{":
                    brace_depth += 1
                elif ch == "}":
                    if brace_depth > 0:
                        brace_depth -= 1
                elif ch == ">" and brace_depth == 0:
                    yield tag_name, content[m.start() : i + 1], m.start()
                    break
            i += 1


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
    code_lines = [
        ln
        for ln in lines
        if not ln.strip().startswith("//")
        and not ln.strip().startswith("/*")
        and not ln.strip().startswith("*")
    ]
    has_sticky = bool(RE_STICKY.search("\n".join(code_lines)))

    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if (
            stripped.startswith("//")
            or stripped.startswith("/*")
            or RE_IGNORE.search(line)
        ):
            continue

        if RE_H_SCREEN.search(line):
            findings.append(
                Finding(
                    rel,
                    idx,
                    "H_SCREEN",
                    "WARN",
                    "Use min-h-[100svh] or min-h-[100dvh] instead of h-screen/min-h-screen to avoid iOS Safari jumps.",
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

        if RE_RAW_WINDOW_WIDTH.search(line):
            findings.append(
                Finding(
                    rel,
                    idx,
                    "RAW_WINDOW_WIDTH",
                    "WARN",
                    "Avoid reading window.innerWidth inline during render (hydration mismatch risk); use useViewport().",
                )
            )

        if has_sticky and RE_UNCLAMPED_TALL_H.search(line):
            findings.append(
                Finding(
                    rel,
                    idx,
                    "UNCLAMPED_STICKY_HEIGHT",
                    "WARN",
                    "Hardcoded tall height (>=650px) inside a sticky layout can clip on 720p/768p laptops; use clamp(..., dvh, ...).",
                )
            )

        if any(has_unspaced_calc_operator(expr) for expr in iter_calc_expressions(line)):
            findings.append(
                Finding(
                    rel,
                    idx,
                    "CALC_MISSING_SPACES",
                    "WARN",
                    "CSS calc() requires spaces around `+` and `-` (use `_` inside Tailwind arbitrary values, or define a CSS variable in globals.css).",
                )
            )

        if file_path.suffix == ".tsx" and RE_PHYSICAL_RTL.search(line):
            findings.append(
                Finding(
                    rel,
                    idx,
                    "PHYSICAL_RTL_CLASS",
                    "INFO",
                    "Physical directional utility (ml/mr/pl/pr/text-left/right) found; prefer logical ms/me/ps/pe/text-start/end for RTL/LTR.",
                )
            )

    if file_path.suffix == ".tsx":
        for tag_name, tag, start_pos in iter_jsx_opening_tags(content):
            line_no = content.count("\n", 0, start_pos) + 1
            if RE_IGNORE.search(lines[line_no - 1]) or RE_IGNORE.search(tag):
                continue

            if tag_name == "Image":
                if RE_FILL_PROP.search(tag) and not RE_SIZES_PROP.search(tag):
                    findings.append(
                        Finding(
                            rel,
                            line_no,
                            "IMAGE_NO_SIZES",
                            "WARN",
                            "next/image with `fill` is missing a `sizes` attribute (risks downloading oversized images on mobile).",
                        )
                    )
                if RE_PRIORITY_PROP.search(tag):
                    findings.append(
                        Finding(
                            rel,
                            line_no,
                            "DEPRECATED_IMG_PRIORITY",
                            "WARN",
                            "Deprecated next/image `priority` prop; use `loading=\"eager\" fetchPriority=\"high\"` in Next.js 16+.",
                        )
                    )
            elif tag_name in ("input", "select", "textarea"):
                if RE_NON_TEXT_INPUT.search(tag):
                    continue
                if RE_SMALL_TEXT_MOBILE.search(tag) and not RE_BASE_TEXT_MOBILE.search(tag):
                    findings.append(
                        Finding(
                            rel,
                            line_no,
                            "MOBILE_INPUT_ZOOM",
                            "WARN",
                            "Mobile input uses text-xs/text-sm (<16px), triggering iOS Safari auto-zoom; use `text-base sm:text-sm`.",
                        )
                    )
            elif tag_name in ("button", "a"):
                if RE_TINY_BOX.search(tag) and not RE_SAFE_MIN_TARGET.search(tag):
                    findings.append(
                        Finding(
                            rel,
                            line_no,
                            "SMALL_TAP_TARGET",
                            "INFO",
                            "Interactive button/link has a compact fixed box (<=32px); verify >=44x44px hit area on touch devices.",
                        )
                    )

    return findings


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Read-only responsive & adaptive static auditor (v2.1)."
    )
    parser.add_argument("target", help="Directory to scan (e.g. src)")
    parser.add_argument(
        "--strict",
        action="store_true",
        help="Exit with code 1 if any ERROR or WARN findings exist.",
    )
    parser.add_argument(
        "--strict-info",
        action="store_true",
        help="Exit with code 1 if any ERROR, WARN, or INFO findings exist.",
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

    if args.strict_info and (errors > 0 or warns > 0 or infos > 0):
        return 1
    if args.strict and (errors > 0 or warns > 0):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
