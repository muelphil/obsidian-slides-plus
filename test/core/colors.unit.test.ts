import { COLOR_FILTERS } from "../../src/core/expression/colors";
import { mainColors, switchTheme } from "../../src/core/resources/colors";
import type { Theme } from "../../src/core/resources/theme";
import type { Dict } from "../../src/core/types";
import { bodies, compile } from "./memoryHost";

const { mix, darken, lighten, contrast, readable } = COLOR_FILTERS;

const files = {
    "Themes/base/theme.yaml": `
vars:
  primary: "#0000ff"
  secondary: "#ff0000"
  colors:
    background: "#ffffff"
    tint: "{{ vars.primary | lighten(90) }}"
    cover: "{{ vars.colors.tint | darken(50) }}"
options:
  chartColors: ["{{ vars.primary }}", "{{ vars.secondary }}"]
mermaid:
  themeVariables: { primaryColor: "{{ vars.colors.tint }}" }`,
    "Themes/child/theme.yaml": `
extends: base
vars: { primary: "#00ff00" }`,
};

function theme(name: string, vars: Record<string, unknown>): Theme {
    return { id: name, name, folders: [], css: [], manifest: { vars } };
}

describe("color filters", () => {
    it("mix colors", () => {
        expect(mix("#000", "#fff", 25)).toBe("#404040");
        expect(darken("#ffffff", 50)).toBe("#808080");
        expect(lighten("black", 100)).toBe("#ffffff");
        expect(() => mix("nothing", "#fff")).toThrow(
            '"nothing" is not a color',
        );
    });

    it("find readable text", () => {
        expect(contrast("#0b6e75")).toBe("#ffffff");
        expect(contrast("#ffd95e")).toBe("#1a1a1a");
        expect(readable("#0b6e75", "#fff")).toBe("#0b6e75");
        expect(readable("#ffd95e", "#fff")).not.toBe("#ffd95e");
        expect(readable("#0b6e75", "#111")).not.toBe("#0b6e75");
    });
});

describe("colors of a theme", () => {
    it("follow the main color of the deck", () => {
        const body = "{{ vars.colors.tint }} {{ vars.colors.cover }}";
        const text = (properties: Dict) =>
            bodies(compile(body, { files, properties }))[0];
        expect(text({ theme: "base" })).toBe("#e6e6ff #737380");
        expect(text({ theme: "child" })).toBe("#e6ffe6 #738073");
        expect(text({ theme: "base", primary: "#ff0000" })).toBe(
            "#ffe6e6 #807373",
        );
        expect(text({ theme: "base", vars: { primary: "red" } })).toBe(
            "#ffe6e6 #807373",
        );
        expect(
            text({ theme: "base", vars: { colors: { tint: "#000000" } } }),
        ).toBe("#000000 #000000");
    });

    it("follow the main color of a slide", () => {
        const deck = compile(
            "<!--slide primary=red-->\n{{ vars.colors.tint }}\n\n---\n\n{{ vars.colors.tint }}",
            { files, properties: { theme: "base" } },
        );
        expect(bodies(deck)).toEqual(["#ffe6e6", "#e6e6ff"]);
        expect(deck.css).toContain(":root {\n  --se-primary: #0000ff;");
        expect(deck.css).toMatch(
            /\[data-se-index="1"\] \{\n {2}--se-primary: red;/,
        );
        expect(deck.css.match(/--se-colors-tint/g)).toHaveLength(2);
    });

    it("reach charts and diagrams", () => {
        const deck = compile("```mermaid\ngraph TD\n```", {
            files,
            properties: { theme: "base", secondary: "#00aa00" },
        });
        expect(deck.properties.chartColors).toEqual(["#0000ff", "#00aa00"]);
        expect(deck.markdown).toContain('"primaryColor":"#e6e6ff"');
    });

    it("keep the text of diagrams readable", () => {
        const text = (primaryColor: string) =>
            compile("```mermaid\ngraph TD\n```", {
                properties: {
                    mermaid: {
                        themeVariables: {
                            primaryColor,
                            primaryTextColor: "#eef2ea",
                        },
                    },
                },
            }).markdown;
        expect(text("#29473b")).toContain('"primaryTextColor":"#eef2ea"');
        expect(text("#fbe3c4")).toContain('"primaryTextColor":"#1a1a1a"');
        expect(text("nothing")).toContain('"primaryTextColor":"#eef2ea"');
    });

    it("report mistakes", () => {
        const deck = compile("{{ vars.a }}", {
            properties: {
                vars: {
                    a: "{{ vars.b }}",
                    b: "{{ vars.a }}",
                    c: "{{ vars.b | darken }}",
                },
            },
        });
        expect(deck.diagnostics.map(({ message }) => message)).toContain(
            'The value "a" is calculated from itself',
        );
    });
});

describe("switching themes", () => {
    const blue = theme("blue", { primary: "#0000ff", secondary: "#aaaaff" });
    const red = theme("red", { primary: "#ff0000", secondary: "#ffaaaa" });

    it("writes the colors of the new theme", () => {
        expect(mainColors(red)).toEqual({
            primary: "#ff0000",
            secondary: "#ffaaaa",
        });
        expect(switchTheme({}, null, red)).toEqual({
            theme: "red",
            primary: "#ff0000",
            secondary: "#ffaaaa",
        });
        expect(
            switchTheme(
                { theme: "blue", primary: "#0000FF", secondary: "#aaaaff" },
                blue,
                red,
            ),
        ).toMatchObject({ primary: "#ff0000", secondary: "#ffaaaa" });
    });

    it("keeps colors that the author has chosen", () => {
        expect(
            switchTheme(
                { primary: "teal", vars: { secondary: "pink" } },
                blue,
                red,
            ),
        ).toEqual({ theme: "red" });
    });

    it("removes colors that the new theme does not have", () => {
        const next = switchTheme(
            { primary: "#0000ff" },
            blue,
            theme("old", {}),
        );
        expect(next).toEqual({
            theme: "old",
            primary: undefined,
            secondary: undefined,
        });
    });
});
