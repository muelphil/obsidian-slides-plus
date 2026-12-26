const VERBATIM =
    /^@(?:-\w+-)?(?:keyframes|font-face|property|page|counter-style|font-feature-values)\b/;
const LEGACY_ELEMENT = /::?(?:before|after|first-line|first-letter)$/;

/**
 * Keep a stylesheet away from some elements and all that is in them. The
 * priority of its rules does not change, as it would with `@scope`.
 */
export function limitStylesheet(css: string, excluded: string[]): string {
    const areas = excluded.flatMap((area) => [area, `${area} *`]);
    const guard = `:where(:not(${areas.join(", ")}))`;
    return limitRules(css.replace(/\/\*[\s\S]*?\*\//g, ""), guard);
}

function limitRules(css: string, guard: string): string {
    let result = "";
    let cursor = 0;
    while (cursor < css.length) {
        const end = find(css, cursor, "{;");
        if (css[end] !== "{") {
            // `@import …;`, or the space after the last rule
            result += css.slice(cursor, end + 1);
            cursor = end + 1;
            continue;
        }
        const close = find(css, end + 1, "}");
        const prelude = css.slice(cursor, end).trim();
        const block = css.slice(end + 1, close);
        if (!prelude.startsWith("@")) {
            const selectors = splitSelectors(prelude).map((selector) =>
                limitSelector(selector, guard),
            );
            result += `${selectors.join(", ")} {${block}}\n`;
        } else if (VERBATIM.test(prelude)) {
            result += `${prelude} {${block}}\n`;
        } else result += `${prelude} {\n${limitRules(block, guard)}}\n`;
        cursor = close + 1;
    }
    return result;
}

function splitSelectors(text: string): string[] {
    const result: string[] = [];
    let cursor = 0;
    while (cursor < text.length) {
        const end = find(text, cursor, ",");
        result.push(text.slice(cursor, end).trim());
        cursor = end + 1;
    }
    return result;
}

/** Conditions go before a pseudo-element, which is always the last part. */
function limitSelector(selector: string, guard: string): string {
    const legacy = LEGACY_ELEMENT.exec(selector)?.index;
    let place = legacy ?? find(selector, 0, ":");
    while (legacy === undefined && place < selector.length) {
        if (selector[place + 1] === ":") break;
        place = find(selector, place + 1, ":");
    }
    return selector.slice(0, place) + guard + selector.slice(place);
}

/** Next of these characters that is not in a string, bracket or block. */
function find(text: string, from: number, wanted: string): number {
    let depth = 0;
    for (let index = from; index < text.length; index++) {
        const char = text[index];
        if (char === "\\") index++;
        else if (depth === 0 && wanted.includes(char)) return index;
        else if (char === '"' || char === "'") {
            index = endOfString(text, index);
        } else if ("([{".includes(char)) depth++;
        else if (")]}".includes(char)) depth--;
    }
    return text.length;
}

function endOfString(text: string, start: number): number {
    let index = start + 1;
    while (index < text.length && text[index] !== text[start]) {
        index += text[index] === "\\" ? 2 : 1;
    }
    return index;
}
