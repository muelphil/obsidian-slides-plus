import { type Dict, isDict } from "../types";

const FRONTMATTER = /^---[ \t]*\r?\n([\s\S]*?)\r?\n?---[ \t]*(?:\r?\n|$)/;

/** Git and some editors on Windows end lines with two characters. */
function unixLines(text: string): string {
    return text.replace(/\r\n/g, "\n");
}

/** Separate a note's properties from its text. */
export function splitFrontmatter(
    text: string,
    parseYaml: (yaml: string) => unknown,
): { properties: Dict; body: string; offset: number } {
    const source = text.replace(/^\uFEFF/, "");
    const match = FRONTMATTER.exec(source);
    if (!match) return { properties: {}, body: unixLines(source), offset: 0 };
    let properties: unknown;
    try {
        properties = parseYaml(match[1]);
    } catch {
        // A note with broken properties still has a usable body.
    }
    return {
        properties: isDict(properties) ? properties : {},
        body: unixLines(source.slice(match[0].length)),
        offset: match[0].length,
    };
}
