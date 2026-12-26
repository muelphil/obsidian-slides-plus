// Turns [[themes]] into a list of the built-in themes with their pictures.
import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";

const FOLDER = new URL("../../builtin-themes/", import.meta.url);
/** Related themes next to each other, new ones at the end. */
const ORDER = ["meridian", "plain", "paper", "terminal", "poster", "chalkboard", "beamer"];

const place = (name) => {
    const index = ORDER.findIndex((first) => name.startsWith(first));
    return index < 0 ? ORDER.length : index;
};

function gallery() {
    const items = readdirSync(FOLDER)
        .sort((a, b) => place(a) - place(b) || a.length - b.length)
        .map((name) => {
            const { description, vars } = parse(readFileSync(new URL(`${name}/theme.yaml`, FOLDER), "utf-8"));
            const colors = [vars.primary, vars.secondary]
                .map((color) => `<i style="background: ${color}" title="${color}"></i>`)
                .join("");
            return [
                `<figure id="${name}">`,
                "",
                `![Four slides in the theme ${name}](../../builtin-themes/${name}/preview.webp)`,
                "",
                `<figcaption><code>${name}</code> ${colors}<br>${description}</figcaption>`,
                "</figure>",
            ].join("\n");
        });
    return `<div class="theme-gallery">\n${items.join("\n")}\n</div>`;
}

export const themeGallery = {
    name: "theme-gallery",
    enforce: "pre",
    transform(code, id) {
        if (id.endsWith(".md")) return code.replace(/^\[\[themes\]\]$/m, gallery);
    },
};
