# Appearance and custom code

## Logo and favicon

Upload a logo and favicon under **Settings → Appearance**. Emails use the same logo, and the accent colour of the theme for their buttons. A logo in SVG shows on the site, but emails show the site name instead, because most mail apps don't show SVG.

## Themes

![The theme gallery with a light and a dark version of every theme](/screenshots/themes.png)

**Settings → Appearance → Theme** sets the colours of the status page and the panel. Pick one of the built-in themes:

- **Default**, the standard AeroStat look
- **Midnight**, with a very dark night mode
- **Nord**, **Dracula**, **Solarized** and **Gruvbox**, based on the well-known colour schemes

Every theme has a light and a dark version. Visitors still choose light, dark or their system setting with the button at the top.

## Customize colours

**Customize colours** under the themes changes single colours on top of the theme you picked:

| Colour | Used for |
| --- | --- |
| Background | Behind everything |
| Cards and sidebar | Cards, the panel sidebar and menus |
| Hover and selected | The selected menu item and things you point at |
| Fields | Inputs, dropdowns and table heads |
| Borders | Lines around cards and fields |
| Text, Soft text, Muted text | Titles, longer texts like update messages, and hints |
| Accent | Buttons, links and the selected item. Emails use the light one |
| Operational, Degraded and slow, Down, Maintenance | The status colours, also for badges and bars |
| Minor, Major and Critical incident | The colour of an incident by its severity |

Switch between **Light** and **Dark** to set each mode on its own. The preview shows the colours as you pick them. Empty colours use the theme. Every theme keeps its own changes, so changing Default doesn't change Nord. **Reset all changes** removes the changes of the theme you are looking at.

## Footer

Tick **Hide “Powered by AeroStat”** under **Settings → Appearance → Footer** to leave out that line at the bottom of the status page.

## Notices on the status page

Choose which cards show at the top of the status page under **Settings → Appearance → Notices on the status page**. See [Incidents and maintenance](/docs/features/incidents).

## Code themes

![Code themes with your own CSS, HTML and JavaScript](/screenshots/code-themes.png)

To build your own theme, see [Making a theme](/docs/features/making-themes).

The **Settings → Themes** tab holds your own code as themes you can turn on and off. Click **Create theme**, give it a name and choose where it applies: the status page, the panel or both.

| Field | What it does |
| --- | --- |
| CSS | Added to every page the theme applies to. Override colours or fonts, or hide parts. |
| Header HTML | Shown under the top bar of every public page, for a banner or announcement. |
| Footer HTML | Shown at the bottom of every public page, above "Powered by". |
| JavaScript | Runs on every public page once it has loaded, for analytics or a chat widget. |

The CSS, HTML and JavaScript are used on every page the theme applies to. Scripts inside the HTML fields don't run. Put them in the JavaScript field. Each field can hold up to 100 KB.

### Safe mode

If a theme breaks the panel, open **/manage/safe** on your status page address, for example `https://status.example.com/manage/safe`. Code themes are then off in the panel for your browser, so you can fix or turn off the theme under **Settings → Themes**. **Leave safe mode** at the top of the panel turns them back on.

A new or uploaded theme starts turned off. Tick **Enabled** in the list when it is ready. When several themes are on, they are added in the order they were made.

### Theme zips

**Upload zip** adds a theme from a zip, and **Download** saves a theme as one. A theme zip holds these files, all optional:

| File | Holds |
| --- | --- |
| `theme.json` | The name and where it applies, like `{"name": "Banner", "target": "status"}` (`status`, `panel` or `both`) |
| `style.css` | The CSS |
| `header.html` | The header HTML |
| `footer.html` | The footer HTML |
| `script.js` | The JavaScript |

The files can also sit in one folder inside the zip. A zip can be at most 1 MB.

For example, a banner in `header.html`:

```html
<div style="padding: 10px; text-align: center; background: #fff8c5">
  We are moving to a new server on Friday evening.
</div>
```

::: warning
The JavaScript runs for every visitor of your status page. Admins can use the Code tab right away. Only give someone else the **Custom code** permission if you trust them completely.
:::
