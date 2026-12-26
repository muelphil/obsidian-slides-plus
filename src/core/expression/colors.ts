import Color from "color";
import { toText } from "../types";
import type { Filters } from "./evaluate";

const INK = "#1a1a1a";
const PAPER = "#ffffff";
/** Below this, white text on a color is hard to read. */
const LARGE_TEXT = 3;

/** Shades of a color, to derive a theme from its main ones. */
export const COLOR_FILTERS: Filters = {
    /** `mix("#fff", 80)` is 20% of the color and 80% white. */
    mix: (value, other, percent = 50) => mix(value, other, percent),
    darken: (value, percent = 20) => mix(value, "#000", percent),
    lighten: (value, percent = 20) => mix(value, "#fff", percent),
    /** Text color for this background. */
    contrast: (value, light = PAPER, dark = INK) => {
        const color = read(value);
        return color.contrast(read(light)) >= LARGE_TEXT ? light : dark;
    },
    /** As close to the color as it can be read as text on a background. */
    readable: (value, background = PAPER, ratio = 4.5) => {
        const color = read(value);
        const behind = read(background);
        const target = Color(
            behind.contrast(Color("#fff")) > behind.contrast(Color("#000"))
                ? "#fff"
                : "#000",
        );
        for (let step = 0; step < 1; step += 0.05) {
            const candidate = color.mix(target, step);
            if (candidate.contrast(behind) >= Number(ratio)) {
                return hex(candidate);
            }
        }
        return hex(target);
    },
};

/** Class that gives text on this color a color to read it. */
export function backgroundClass(value: unknown): string | null {
    try {
        return Color(toText(value)).isLight()
            ? "has-light-background"
            : "has-dark-background";
    } catch {
        // A picture, a gradient or a CSS variable
        return null;
    }
}

function mix(value: unknown, other: unknown, percent: unknown): string {
    const share = Math.min(100, Math.max(0, Number(percent))) / 100;
    return hex(read(value).mix(read(other), share || 0));
}

function read(value: unknown): Color {
    try {
        return Color(toText(value).trim());
    } catch {
        throw new Error(`"${toText(value)}" is not a color`);
    }
}

function hex(color: Color): string {
    return color.alpha() < 1 ? color.rgb().string() : color.hex().toLowerCase();
}
