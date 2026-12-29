# Appearance and custom code

## Logo and favicon

Upload a logo and favicon under **Settings → Appearance**. Emails use the same logo, and the accent colour of the theme for their buttons. A logo in SVG shows on the site, but emails show the site name instead, because most mail apps don't show SVG.

## Header

**Settings → Appearance → Header** changes the top of the status page.

**Replace the default header** swaps the top bar for the header HTML of your [code theme](#code-themes). Put `{{ subscribe_button }}` where the **Updates by email** button should go. Without header HTML in a code theme, the default header stays. With this, you can build your own banner with a logo, an image and your own CSS.

## Themes

![The theme gallery with a light and a dark version of every theme](/screenshots/themes.png)

**Settings → Appearance → Theme** sets the colours of the status page and the panel. Pick one of the built-in themes:

- **Default**, the standard AeroStatus look
- **Nord**, based on the well-known cool blue colour scheme
- **Hampternom**, with lavender buttons and the League Spartan font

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

It opens on the mode you are using. Switch between **Light** and **Dark** to set each mode on its own. The panel shows your changes right away, in the mode you pick. A bar at the bottom offers **Undo changes** and **Save**, and nothing is saved until you click Save. Like every form in the panel, AeroStatus asks before you go to another page or tab with unsaved changes. Empty colours use the theme. Every theme keeps its own changes, so changing Default doesn't change Nord. **Reset all colours** removes the changes of the theme you are looking at.

A code theme that adds CSS can set colours too, and those win over the theme you pick. The Theme section then shows a notice with a link to turn the code theme off.

## Footer

Tick **Hide “Powered by AeroStatus”** under **Settings → Appearance → Footer** to leave out that line at the bottom of the status page.

## Visitor statistics

Count the visitors of the status page with Plausible, Umami, Matomo or Google Analytics. Pick the tool under **Settings → General → Visitor statistics** and fill in:

| Tool | What to fill in |
| --- | --- |
| **Plausible** | The domain as you added it in Plausible. Add the address of your own server if you don't use plausible.io. |
| **Umami** | The website ID (Settings → Websites → Edit) and where Umami runs, like `https://cloud.umami.is`. |
| **Matomo** | The site ID (Administration → Websites → Manage) and where Matomo runs. |
| **Google Analytics** | The measurement ID, like `G-XXXXXXXXXX` (Admin → Data streams). |

The script only goes on the status page, never on the panel. Choosing it needs the **Custom code** permission, since it runs for every visitor. Pick **Off** to remove it. Check whether your visitors need a cookie notice for the tool you pick. Plausible, Umami and Matomo can work without cookies.

## Notices on the status page

Choose which cards show at the top of the status page under **Settings → Appearance → Notices on the status page**. See [Incidents and maintenance](/docs/features/incidents).

## Code themes

![Code themes with your own CSS, HTML and JavaScript](/screenshots/code-themes.png)

To build your own theme, see [Making a theme](/docs/features/making-themes).

The **Settings → Themes** tab holds your own code as themes you can turn on and off. Click **Create theme**, give it a name and choose where it applies: the status page, the panel or both.

| Field | What it does |
| --- | --- |
| CSS | Added to every page the theme applies to. Override colours or fonts, or hide parts. |
| Header HTML | Shown under the top bar of every status page, for a banner or announcement. Never shown in the panel. |
| Footer HTML | Shown at the bottom of every status page, above "Powered by". Never shown in the panel. |
| JavaScript | Runs on every page the theme applies to once it has loaded, for analytics or a chat widget. |

The CSS and JavaScript are used on every page the theme applies to, the HTML only on the status page. Scripts inside the HTML fields don't run. Put them in the JavaScript field. Each field can hold up to 100 KB.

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
