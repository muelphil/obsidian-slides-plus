# Themes

A theme decides how slides look: colors, fonts, templates, and what is on every slide.

[[themes]]

## Choose a theme

Run the command **Choose theme**, or click the palette above the slides. It shows all themes with pictures, and changes the open note at once. You can also write the name yourself:

```yaml
theme: chalkboard
primary: "#ffd95e"
secondary: "#ff9e8c"
```

- **All decks**: choose a **Default slide theme** in **Settings → Themes**.
- **One slide**: `<!--slide theme=paper-dark-->`

All of them have the same templates, so a deck works with every one. The two Beamer themes also know `institute` and `shortTitle`, and `vars: { symbols: false }` hides the small arrows.

## Colors

`primary` and `secondary` change a theme. All other colors follow: headings, links, cards, title slides, charts and diagrams.

```slides
---
theme: snippet
primary: "#8a1c4a"
secondary: "#e0a030"
---

### Another primary color

<!--columns-->

- Links such as [this one](https://obsidian.md)
- ==Marked== words
- `code`

<!--slot right class=card-->

#### A card

is a light shade of it.

<!--columns-end-->
```

**Choose theme** writes the two colors of the theme into your deck, so that you see them and can change them. When you switch to another theme, colors that you have changed stay.

One slide can have its own: `<!--slide primary=teal-->`.

A single shade is below `vars`, as in `vars: { colors: { background: "#fffdf8" } }`. [All names](/extend/themes#colors)

## Install a theme

1. Create a folder for themes in your vault, for example `Themes`, and choose it in **Settings → Themes → Themes folder**.
2. Copy the folder of the theme into it. It is the one that contains `theme.yaml`. If the theme is in a Git repository, clone it there:

    ```powershell
    git clone https://github.com/someone/their-theme.git Themes/their-theme
    ```

3. Run **Choose theme**.

A repository can contain several themes. To share your own, give others its folder. A deck can also name a theme by its address, such as `theme: https://github.com/someone/slide-themes/tree/main/ink`. That is for [websites that GitHub builds](/guide/github), and works with an installed theme, too.

::: tip
A theme can run scripts in your presentation, so only use those from people you trust.
:::

## Make a new one

Describe it to an AI agent, give it a PowerPoint file, or write it yourself. [Make a theme](/extend/themes)
