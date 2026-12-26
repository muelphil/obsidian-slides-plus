import path from "node:path";
import { type App, Modal, normalizePath, Setting, type TFile } from "obsidian";
import type { CompiledDeck } from "../core/compile";
import { MAIN_COLORS, mainColors, switchTheme } from "../core/resources/colors";
import type { Theme } from "../core/resources/theme";
import { type Dict, isDict, toText } from "../core/types";
import type { SlidesPlusPlugin } from "../slidesPlus-Plugin";

const PICTURES = ["webp", "png", "jpg"].map((type) => `preview.${type}`);
const LABELS = { primary: "Primary color", secondary: "Secondary color" };

/** Shows all themes with a picture, and changes the note at once. */
export class ThemePicker extends Modal {
    constructor(
        app: App,
        private readonly plugin: SlidesPlusPlugin,
        private readonly file: TFile,
    ) {
        super(app);
    }

    override onOpen(): void {
        this.setTitle("Choose theme");
        this.modalEl.addClass("slides-plus-themes");
        void this.show();
    }

    private async show(): Promise<void> {
        const deck = await this.compile();
        this.contentEl.empty();
        this.showColors(deck);
        const list = this.contentEl.createDiv("slides-plus-theme-list");
        for (const name of deck.themes.names()) {
            const theme = deck.themes.get(name);
            if (theme) this.showTheme(list, theme, deck.theme);
        }
    }

    private async compile(): Promise<CompiledDeck> {
        const text = await this.app.vault.read(this.file);
        return this.plugin.obsidianUtils.decks.compile(this.file.path, text);
    }

    private showTheme(list: HTMLElement, theme: Theme, current: Theme): void {
        const isCurrent = theme.id === current?.id;
        const card = list.createEl("button", {
            cls: "slides-plus-theme",
            attr: { "aria-pressed": String(isCurrent) },
        });
        const picture = this.pictureOf(theme);
        if (picture) {
            card.createEl("img", {
                attr: {
                    src: picture,
                    alt: "",
                },
            });
        } else this.showSwatch(card, theme);
        card.createEl("strong", { text: theme.name });
        card.createSpan({ text: toText(theme.manifest.description) });
        card.addEventListener("click", () => {
            void this.change((properties) =>
                switchTheme(properties, current, theme),
            );
        });
    }

    /** Built-in themes are in the plugin's folder, others in the vault. */
    private pictureOf(theme: Theme): string | null {
        const host = this.plugin.obsidianUtils;
        const file = PICTURES.map((name) => `${theme.folders[0]}/${name}`).find(
            (name) => host.readFile(name) !== null,
        );
        if (!file) return null;
        const inVault = path.relative(host.vaultDirectory, host.locate(file));
        const { adapter } = this.app.vault;
        return adapter.getResourcePath(normalizePath(inVault));
    }

    /** A theme without a picture shows its two colors. */
    private showSwatch(card: HTMLElement, theme: Theme): void {
        const swatch = card.createDiv("slides-plus-theme-swatch");
        for (const color of Object.values(mainColors(theme))) {
            swatch.createDiv().style.background = color;
        }
    }

    private showColors({ properties, theme }: CompiledDeck): void {
        const defaults = mainColors(theme);
        const row = this.contentEl.createDiv("slides-plus-theme-colors");
        const vars = isDict(properties.vars) ? properties.vars : {};
        for (const name of MAIN_COLORS) {
            const standard = defaults[name];
            if (!standard) continue;
            const value = toText(vars[name] ?? properties[name]) || standard;
            const setting = new Setting(row).setName(LABELS[name]);
            setting.addColorPicker((picker) =>
                picker.setValue(value).onChange((color) => {
                    void this.write((values) => {
                        values[name] = color;
                    });
                }),
            );
            setting.addExtraButton((button) =>
                button
                    .setIcon("rotate-ccw")
                    .setTooltip("Color of the theme")
                    .onClick(
                        () => void this.change(() => ({ [name]: standard })),
                    ),
            );
        }
    }

    private async change(next: (properties: Dict) => Dict): Promise<void> {
        await this.write((properties) => {
            for (const [key, value] of Object.entries(next(properties))) {
                if (value === undefined) delete properties[key];
                else properties[key] = value;
            }
        });
        await this.show();
    }

    private write(change: (properties: Dict) => void): Promise<void> {
        return this.app.fileManager.processFrontMatter(this.file, change);
    }
}
