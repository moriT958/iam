// Vite plugin: writes the site font, PlemolJP, to src/assets/fonts/ for
// index.css (and the preload in index.html) to pick up.
//
// The full font is over 2 MB, so `vite build` subsets it to the characters the
// site actually uses: every character in the sources (posts included) plus
// printable ASCII, for whatever is typed into the search box. `vite` (dev)
// copies the full font instead, so text being edited never misses a glyph.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, join } from "node:path";
import subsetFont from "subset-font";
import type { Plugin } from "vite";

const SCAN_EXTS = new Set([".md", ".ts", ".tsx", ".css", ".html"]);

// Features browsers turn on by default (pyftsubset's default set, trimmed to
// those relevant to a Latin + Japanese text face).
const DEFAULT_FEATURES = [
  "calt",
  "ccmp",
  "clig",
  "kern",
  "liga",
  "locl",
  "mark",
  "mkmk",
  "rlig",
  "rvrn",
];

const ASCII = Array.from({ length: 0x7f - 0x20 }, (_, i) =>
  String.fromCharCode(0x20 + i),
).join("");

function collectText(paths: string[]): string {
  const chars = new Set(ASCII);
  const scan = (path: string) => {
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      const full = join(path, entry.name);
      if (entry.isDirectory()) scan(full);
      else if (SCAN_EXTS.has(extname(entry.name))) {
        for (const ch of readFileSync(full, "utf-8")) chars.add(ch);
      }
    }
  };
  for (const path of paths) {
    if (extname(path))
      for (const ch of readFileSync(path, "utf-8")) chars.add(ch);
    else scan(path);
  }
  return [...chars].join("");
}

export function font(opts: {
  /** The full font (woff2). */
  src: string;
  /** Where index.css expects the font. */
  out: string;
  /** Files and directories whose text the subset must cover. */
  scan: string[];
}): Plugin {
  let build = false;
  return {
    name: "iam:font",
    configResolved(config) {
      build = config.command === "build";
    },
    async buildStart() {
      const full = readFileSync(opts.src);
      const data = build
        ? await subsetFont(full, collectText(opts.scan), {
            targetFormat: "woff2",
            // HarfBuzz keeps every layout feature by default, which drags in
            // thousands of alternate glyphs (vertical forms and the like).
            // Keep only the defaults browsers apply, as pyftsubset does.
            keepFeatures: DEFAULT_FEATURES,
          })
        : full;
      // Rewrite only on change, so the dev server does not reload for nothing.
      if (existsSync(opts.out) && readFileSync(opts.out).equals(data)) return;
      mkdirSync(dirname(opts.out), { recursive: true });
      writeFileSync(opts.out, data);
    },
  };
}
