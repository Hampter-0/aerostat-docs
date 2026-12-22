# Making a theme

A **code theme** changes how the status page and the panel look with your own CSS, and can add HTML and JavaScript to the status page. You add themes under **Settings → Themes**: write one there, or upload it as a zip.

For only changing colours you don't need code: pick a theme and use **Customize colours** under **Settings → Appearance**. See [Appearance and custom code](/docs/features/appearance).

## The zip

A theme zip holds up to five files. All of them are optional.

| File | Holds |
| --- | --- |
| `theme.json` | The name, and where the theme applies |
| `style.css` | The CSS |
| `header.html` | HTML at the top of every status page |
| `footer.html` | HTML at the bottom of every status page |
| `script.js` | JavaScript that runs on every page the theme applies to once it has loaded |

`theme.json` looks like this:

```json
{
  "name": "My theme",
  "target": "both"
}
```

`target` is `status` for the status page, `panel` for the panel, or `both`. The CSS and JavaScript are used wherever the theme applies. The header and footer HTML only show on the status page, never in the panel. The files can also sit in one folder inside the zip. A zip can be at most 1 MB, and each file at most 100 KB.

**Download** on a theme in **Settings → Themes** saves it in exactly this format, so the easiest start is to create a theme in the panel and download it.

## Colours: CSS variables

The status page and the panel take all their colours from CSS variables. Setting these is the quickest and most reliable way to restyle everything at once:

| Variable | Used for |
| --- | --- |
| `--panel-soft` | The page background |
| `--panel` | Cards, the panel sidebar and menus |
| `--panel-hover` | Things you point at |
| `--nav-active` | The selected menu item |
| `--field` | Inputs, dropdowns |
| `--table-head` | Table headers |
| `--chip-bg` | Small chips and tags |
| `--border`, `--border-soft` | Lines around cards and fields |
| `--text` | Titles and normal text |
| `--text-soft` | Longer texts like update messages |
| `--muted`, `--subtle` | Hints, times and labels |
| `--blue` | The accent colour: buttons and links |
| `--green`, `--success`, `--success-text` | Operational |
| `--amber`, `--warning`, `--warning-text` | Degraded and slow |
| `--red`, `--danger-text` | Down |
| `--info` | Maintenance |
| `--tone-minor`, `--tone-major`, `--tone-critical` | Incident severity colours |

Visitors can switch between light and dark. The page then has `data-theme="light"` or `data-theme="dark"` on the `<html>` element. Set your colours for both, or set the same colours for both to always look one way:

```css
:root,
:root[data-theme="light"],
:root[data-theme="dark"] {
    color-scheme: dark;
    --panel-soft: #11131f;
    --panel: #161827;
    --text: #eceef7;
    --blue: #a3aaf0;
}
```

The theme CSS is added after the built-in styles and after the colours from **Customize colours**, so with the same selector your theme wins.

## Fonts

Load a font with `@import` at the top of `style.css`, then set it on the root:

```css
@import url('https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;500;700&display=swap');

:root {
    font-family: 'League Spartan', system-ui, sans-serif;
}

body, button, input, select, textarea {
    font-family: inherit;
}
```

## Useful class names

For changes beyond colours, these are the main parts of the pages. Use your browser's developer tools to find others.

| Class | Part |
| --- | --- |
| `.status-nav` | The top bar of the status page |
| `.operational-hero` | The big status at the top |
| `.notice` | The cards about incidents and maintenance at the top |
| `.live-status` | The list of services |
| `.live-service-card` | One group of services |
| `.bar` | One day in an uptime bar |
| `.site-footer`, `.powered-by` | The footer of the status page |
| `.manage-shell` | The whole panel |
| `.manage-sidebar` | The panel sidebar |
| `.manage-panel` | A card in the panel |
| `.button-primary`, `.button-secondary` | Buttons in the panel |
| `.state-badge` | Status badges |

Class names can change in a new version. Colours set with the variables above keep working, so prefer those when you can.

## Example: a dark brand theme

This theme gives the status page and the panel the colours and font of a company site. Save it as `style.css` next to a `theme.json` with `"target": "both"`, zip both files and upload the zip.

```css
@import url('https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;500;700&display=swap');

:root,
:root[data-theme="light"],
:root[data-theme="dark"] {
    color-scheme: dark;
    font-family: 'League Spartan', system-ui, sans-serif;
    --panel-soft: #11131f;
    --panel: #161827;
    --panel-hover: #1f2131;
    --nav-active: #262838;
    --field: #1a1c2b;
    --border: #2a2c40;
    --border-soft: #1f2131;
    --text: #eceef7;
    --muted: #a9aec6;
    --blue: #a3aaf0;
    --link: #a3aaf0;
}

body, button, input, select, textarea {
    font-family: inherit;
}

.button-primary {
    color: #11131f;
    background: #a3aaf0;
}
```

## Testing

1. Upload the zip under **Settings → Themes**. A new theme starts turned off.
2. Tick **Enabled** and open the status page in another tab.
3. Change the theme with **Edit**, or fix the files and upload again.

If something looks wrong, untick **Enabled** and the page is back to normal right away. If the theme broke the panel itself, open **/manage/safe**: code themes are then off in the panel for your browser until you click **Leave safe mode**.
