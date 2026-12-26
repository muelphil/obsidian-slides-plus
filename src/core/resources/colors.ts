import { type Dict, isDict, toText } from "../types";
import type { Theme } from "./theme";

/** The colors of a theme that all others are calculated from. */
export const MAIN_COLORS = ["primary", "secondary"] as const;

export type MainColor = (typeof MAIN_COLORS)[number];
export type MainColors = Partial<Record<MainColor, string>>;

/** What a theme uses unless a deck sets its own. */
export function mainColors(theme: Theme | null): MainColors {
    const vars = theme?.manifest.vars ?? {};
    return Object.fromEntries(
        MAIN_COLORS.map((name) => [name, toText(vars[name])]).filter(
            ([, value]) => value !== "" && !value.includes("{{"),
        ),
    ) as MainColors;
}

/**
 * Properties of a deck after changing its theme. The colors of the new theme
 * are written out, so that they can be seen and changed. Those that the author
 * has chosen stay.
 */
export function switchTheme(
    properties: Dict,
    from: Theme | null,
    to: Theme,
): Dict {
    const before = mainColors(from);
    const after = mainColors(to);
    const own = isDict(properties.vars) ? properties.vars : {};
    const result: Dict = { theme: to.name };
    for (const name of MAIN_COLORS) {
        const current = toText(properties[name]);
        const isChosen =
            current !== "" &&
            current.toLowerCase() !== before[name]?.toLowerCase();
        if (name in own || isChosen) continue;
        result[name] = after[name];
    }
    return result;
}
