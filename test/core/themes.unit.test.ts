import { existsSync, readdirSync, readFileSync } from "node:fs";
import { limitStylesheet } from "../../src/core/render/limitCss";
import { bodies, compile } from "./memoryHost";

const TEMPLATES = ["default", "section", "statement", "title", "toc", "wide"];

describe("built-in themes", () => {
    const themes = readdirSync("builtin-themes");
    const parentOf = (theme: string) =>
        /^extends: (.+)$/m.exec(
            readFileSync(`builtin-themes/${theme}/theme.yaml`, "utf-8"),
        )?.[1];

    // A variant such as "paper-dark" takes those of its own family.
    it.each(themes)("%s does not show templates of Meridian", (theme) => {
        const parent = parentOf(theme);
        if (parent && parent !== "meridian") return;
        if (theme === "meridian-dark") return;
        for (const name of TEMPLATES) {
            const file = `builtin-themes/${theme}/templates/${name}.md`;
            expect([file, existsSync(file)]).toEqual([file, true]);
        }
        expect(existsSync(`builtin-themes/${theme}/overlays/frame.md`)).toBe(
            true,
        );
    });
});

describe("drawings of built-in themes", () => {
    // Reveal copies the classes of a slide to its background, which has the
    // size of the window. They would appear twice.
    it.each(readdirSync("builtin-themes"))("%s says where", (theme) => {
        const folder = `builtin-themes/${theme}/css`;
        const files = existsSync(folder) ? readdirSync(folder) : [];
        const css = files
            .map((file) => readFileSync(`${folder}/${file}`, "utf-8"))
            .join("\n");
        const unclear =
            /^\.reveal (?::is\()?(?:\.mr-(?:title|section|statement|wide|default)\b(?!-)(?:, )?)+\)?::(?:before|after)/gm;
        expect(css.match(unclear)).toBeNull();
    });
});

describe("a missing template", () => {
    const files = {
        "Themes/base/theme.yaml": "defaultTemplate: default",
        "Themes/base/templates/default.md": "[{{ slots.content }}]",
        "Themes/bare/theme.yaml": "vars: { a: 1 }",
    };
    const text = "<!--slide template=nothing-->\nHi";

    it("becomes the default one of the theme", () => {
        const deck = compile(text, { files, properties: { theme: "base" } });
        expect(bodies(deck)).toEqual(["[Hi]"]);
        expect(deck.diagnostics).toMatchObject([
            {
                severity: "warning",
                message: expect.stringContaining("nothing"),
            },
        ]);
    });

    it("is an error when there is none", () => {
        const deck = compile(text, { files, properties: { theme: "bare" } });
        expect(bodies(deck)).toEqual(["Hi"]);
        expect(deck.diagnostics).toMatchObject([{ severity: "error" }]);
    });
});

describe("styles of the deck's theme", () => {
    const files = {
        "Themes/base/theme.yaml": "css: base.css",
        "Themes/base/base.css": ".reveal h3 { background: url(a.svg); }",
        "Themes/other/theme.yaml": "css: other.css",
        "Themes/other/other.css": ".reveal h3 { color: red; }",
    };
    const properties = { theme: "base" };

    it("do not reach slides with another theme", () => {
        const deck = compile("a\n\n---\n<!--slide theme=other-->\nb", {
            files,
            properties,
        });
        expect(deck.limitedStylesheets).toEqual([
            '.reveal h3:where(:not([data-se-theme="other"], [data-se-theme="other"] *)) { background: url("/Themes/base/a.svg"); }\n',
        ]);
        expect(
            compile("a", { files, properties }).limitedStylesheets,
        ).toBeNull();
    });

    it.each([
        ["a, b > c {x: 1}", "a%, b > c% {x: 1}\n"],
        [":is(a, b) c::before {x: 1}", ":is(a, b) c%::before {x: 1}\n"],
        ["a:after {x: 1}", "a%:after {x: 1}\n"],
        ["a:hover {x: 1}", "a:hover% {x: 1}\n"],
        ['a[b="{,"] {content: "}"}', 'a[b="{,"]% {content: "}"}\n'],
        ["/* a { */ a {x: 1}", "a% {x: 1}\n"],
        ["a { & b, & c {x: 1} }", "a% { & b, & c {x: 1} }\n"],
        ["@media print { a {x: 1} }", "@media print {\na% {x: 1}\n }\n"],
        [
            "@keyframes k { from, to {x: 1} }",
            "@keyframes k { from, to {x: 1} }\n",
        ],
        ['@import "a.css"; a {}', '@import "a.css";a% {}\n'],
    ])("changes %s", (css, expected) => {
        const guard = ":where(:not(.x, .x *))";
        expect(limitStylesheet(css, [".x"])).toBe(
            expected.replaceAll("%", guard),
        );
    });
});
