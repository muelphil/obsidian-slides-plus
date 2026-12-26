// Pictures of the built-in themes, for the docs and for "Choose theme".
// After a build: node scripts/theme-previews.mjs [theme…]
import { execFile } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const THEMES = "builtin-themes";
const AT_ONCE = 3;
const run = promisify(execFile);
const chosen = process.argv.slice(2);
const themes = chosen.length > 0 ? chosen : readdirSync(THEMES);
const out = mkdtempSync(path.join(tmpdir(), "theme-previews-"));

async function preview(theme) {
    const { stdout } = await run("node", [
        "build/cli.js",
        "pictures",
        "test-deck.md",
        ...["--root", "skills/create-theme"],
        ...["--theme", theme],
        // Title, section, text and chart
        ...["--slides", "1-4"],
        ...["--out", path.join(out, theme)],
        ...["--sheet", `${THEMES}/${theme}/preview.webp`],
    ]);
    console.log(theme, stdout.trim());
}

try {
    const next = async () => {
        while (themes.length > 0) await preview(themes.shift());
    };
    await Promise.all(Array.from({ length: AT_ONCE }, next));
} finally {
    rmSync(out, { recursive: true, force: true });
}
