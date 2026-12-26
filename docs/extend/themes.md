# Make a theme

A theme is a folder. It holds one file with settings, and next to it the templates, components and styles that its slides use. [Choose or install a theme](/guide/themes)

## With an AI agent

Describe the look, and an agent such as Claude Code, Codex or Copilot makes the theme.

1. [Copy the skills](/extend/skills#install-them) to where your agent looks for them.
2. Create a folder for themes in your vault, for example `Themes`, and choose it in **Settings → Themes → Themes folder**.
3. Start the agent in the folder of your vault and ask:

    > Make a Slides++ theme called `orchard`: dark green and warm red, serif titles, lots of space, our logo from `logo.svg` in the lower right.

4. The agent writes `Themes/orchard`, makes a test deck with every kind of slide, and looks at pictures of it.
5. Run **Choose theme**, and ask for changes: “The titles should be smaller.”

Good things to tell it:

- the two main colors, or a website or picture to take them from
- what the talks are for: a lecture, a pitch, a workshop
- a [built-in theme](/guide/themes) that is close
- what must be on every slide

If you only want other colors, you need no theme. [Two properties](/guide/themes#colors) are enough.

## From a PowerPoint file

The agent can also read colors, fonts, logo and layouts from the template of your company, as `.pptx` or `.potx`. Tables, code, diagrams and citations fit from the start.

Put the file into your vault and ask:

> Make a Slides++ theme called `mine` from `Template.pptx`.

It compares its pictures with the template. The more it can see, the better: a PDF of a few good slides helps.

- **Fonts** in a PowerPoint file cannot be used in a browser. The theme names them, and they show on computers that have them.
- **Logos** often have rules. Check them before you publish the theme, and use a private repository to share it with colleagues.

## Make your own

Most themes only change colors, fonts and a logo. Extend a built-in theme for that.

1. Choose a folder for themes, as above.
2. Create `Themes/mine/theme.yaml`:

    ```yaml
    name: mine
    description: Violet and honey, with Georgia
    extends: meridian
    css: css/mine.css
    vars:
      primary: "#7a3e9d"
      secondary: "#d98e04"
    ```

3. Create `Themes/mine/css/mine.css`:

    ```css
    :root {
      --r-main-font: Georgia, serif;
    }
    ```

4. Run **Choose theme**, or write `theme: mine` in a deck.

The result:

```slides
---
theme: mine
title: My theme
subtitle: Two colors and a font
---

---

### Everything else

comes from **Meridian**, such as

1. templates
2. spacing
3. [links](https://obsidian.md) and `code`
```

Templates and styles of the parent stay in use until your theme has a file with the same name.

## Colors

A theme sets `primary` and `secondary`. Meridian calculates all other colors from them, below `vars.colors`:

| Name | Used for | Calculated as |
| --- | --- | --- |
| `background` | Slides | White |
| `text`, `heading` | Text, titles | Almost black, with some `primary` |
| `link` | Links, list markers | `primary`, readable on the background |
| `quiet`, `line` | Small gray text, lines of tables | Lighter `text` and `primary` |
| `tint` | Cards, code | Very light `primary` |
| `highlight` | `==marked==` text | Light `secondary` |
| `onPrimary` | Text on `primary` | White or almost black |
| `cover`, `coverGlow`, `onCover` | Title slides: background, light in the corner, text | From `heading` |
| `section`, `sectionGlow`, `onSection` | Section slides | From `tint` |
| `onDark`, `onLight`, `linkOnDark`, `linkOnLight` | Slides and boxes with a background of their own | `text` and `link`, changed as far as needed |

Set one to change only that. The calculation is an [expression](/reference/values) with [functions for colors](/reference/values#colors), and you can write your own:

```yaml
vars:
  primary: "#7a3e9d"
  secondary: "#d98e04"
  colors:
    cover: "{{ vars.primary | darken(45) }}"
    section: "{{ vars.secondary | lighten(85) }}"
```

They are calculated again when a deck or a slide sets another `primary`. That also works for your own names, and in `options` and `mermaid`.

Styles use the same values: `var(--se-primary)`, `var(--se-secondary)`, `var(--se-colors-tint)`. Write no color twice, and every deck can change them.

## The folder

```text
Themes/mine/
├── theme.yaml          Settings of the theme (required)
├── css/mine.css        Styles, listed in theme.yaml
├── templates/          One note per kind of slide
│   ├── title.md
│   └── default.md
├── overlays/frame.md   What stays in place: logo, footer, slide number
├── components/         Parts that templates and slides use
├── assets/             Images and fonts
└── preview.webp        Picture for “Choose theme” (.webp, .png or .jpg)
```

## theme.yaml

```yaml
name: mine                 # for `theme: mine`. The default is the folder's name
description: House style   # shown in suggestions
extends: meridian          # take over everything that is not set here
css: css/mine.css          # one file or a list

firstTemplate: title       # for the first slide
defaultTemplate: default   # for slides that name none
overlay: frame             # overlays/frame.md, or false

options:                   # any deck property
  width: 1600
  height: 900
  margin: 0
  center: false
  transition: fade
  highlightTheme: theme-colors   # code in the colors of the theme
  chartColors: ["{{ vars.primary }}", "{{ vars.secondary }}"]

vars:                      # values a deck may change
  primary: "#7a3e9d"
  secondary: "#d98e04"
  sections: none           # section names in Meridian's footer: bottom, top or none

mermaid:
  themeVariables: { primaryBorderColor: "{{ vars.primary }}" }

classes:                   # suggested in <!--style class="…"-->
  table: { compact: Smaller text and less padding }
  text: { muted: Gray, smaller text }
```

Everything is optional. Without `extends`, a theme starts from nothing and needs templates and styles of its own.

## Templates

A template is a note that arranges a slide. `{{ slots.content }}` is what the author wrote:

```markdown
---
description: Title and content, with a photo on the right
props:
  photo: ""
---
<!--slide class="photo-slide"-->
<div class="photo-text">

{{ slots.content }}

<!--footnotes-->

</div>
<img class="photo" src="{{ theme.path }}/assets/{{ props.photo }}">
```

As `templates/photo.md`, a slide uses it with `<!--slide template=photo photo="field.jpg"-->`.

- **`props`** are the arguments, with their defaults.
- **`<!--slide …-->`** inside a template sets classes, background and overlay of the slide.
- **Empty lines** around `{{ slots.content }}` are needed. Without them, Markdown inside HTML stays plain text.
- **`<!--footnotes-->`** marks the place for footnotes. Leave room for them.
- **More places**: a slide can fill `{{ slots.source }}` with `<!--slot source-->`. List it below `slots` so the editor suggests it.

[Values](/reference/values) such as `headings.h2.current.title` and [components](/reference/components) such as `<!--toc-->` work in templates, too.

### Templates to have

Decks can switch between themes that have the same templates. All built-in ones have:

| Template | For |
| --- | --- |
| `title` | First slide, with `deck.title`, `deck.subtitle`, `deck.author` and `deck.date` |
| `section` | Divider before a section |
| `default` | Title and content |
| `wide` | A large figure |
| `statement` | One sentence |
| `toc` | Table of contents |

If a slide names a template that its theme does not have, it gets the theme's `defaultTemplate`, and the problem is listed.

A theme with `extends` also uses templates, components and overlays of the other theme, unless it has a file with the same name. For a look of its own, a theme needs all six templates and the overlay: copy them and change what is different. A variant, such as other colors, needs none.

When a slide has another theme than its deck, the styles of the two do not mix.

## The overlay

`overlays/frame.md` is drawn above the slides and stays in place while they change. It is for the logo, the footer and the slide number:

```markdown
<footer class="my-footer">
<img src="{{ theme.path }}/assets/logo.svg" alt="">
<!--sections level=2-->
<span>{{ slide.number }}</span>
</footer>
```

A template turns it off with `<!--slide overlay=none-->`.

## Styles

Slides are 1600 × 900 pixels in the built-in themes and scaled to the screen, so use `px` for places and `em` for distances in text.

```css
:root {                                  /* fonts, sizes and space */
  --r-main-font: "Source Sans Pro", sans-serif;
  --r-main-font-size: 40px;
  --r-heading-font: Georgia, serif;
  --r-heading3-size: 60px;               /* title of a slide */
  --mr-side: 80px;                       /* space left and right, with Meridian */
  --mr-radius: 14px;                     /* round corners, with Meridian */
}
.reveal h3 { font-size: 64px; }          /* elements on slides */
.reveal .photo-slide .photo { … }        /* parts of a template */
.my-footer { … }                         /* parts of the overlay */
```

- Start selectors for slides with `.reveal`. That also lets [one slide](/guide/slides#settings-of-a-slide) use another theme without mixing the two.
- Values from `vars` arrive as `var(--se-primary)` and `var(--se-colors-tint)`.
- Without `extends`, set the colors here, too: `--r-background-color`, `--r-main-color`, `--r-heading-color` and `--r-link-color`.
- Addresses in `url(…)` are relative to the CSS file.
- Put fonts into the theme folder instead of loading them from the internet, so exports work offline.

## Check a theme

1. Copy the [test deck](https://github.com/muelphil/obsidian-slides-plus/blob/main/skills/create-theme/test-deck.md) into your vault, and set its `theme`. The [example deck](/example) contains everything a theme has to style.
2. Look through all slides, also with another `primary`.
3. Run `cli.js check` on it. It reports missing templates and unknown arguments.
4. Make the picture for **Choose theme**:

    ```sh
    node .obsidian/plugins/slides-plus/cli.js pictures "Test deck.md" --theme mine --slides 1-4 --sheet Themes/mine/preview.webp
    ```

Files of a theme in your vault that has the name of a built-in one take its place.
