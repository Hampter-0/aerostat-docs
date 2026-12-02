<div align="center">

<img src="docs/public/logo.svg" alt="AeroStat logo" width="120" />

# AeroStat docs

[![AeroStat](https://img.shields.io/badge/AeroStat-main%20repo-56C7E4?logo=github&logoColor=white)](https://github.com/Hampter-0/AeroStat)
[![Site](https://img.shields.io/badge/aerostatus.nl-live-1678C2?logo=readthedocs&logoColor=white)](https://aerostatus.nl)
[![VitePress](https://img.shields.io/badge/VitePress-1.6-646CFF?logo=vite&logoColor=white)](https://vitepress.dev)

**The website and documentation of AeroStat: the landing page on [aerostatus.nl](https://aerostatus.nl) and the docs on [aerostatus.nl/docs](https://aerostatus.nl/docs/).**

AeroStat itself, a self-hosted status page with uptime monitoring, incidents and maintenance, lives in the
[main repository](https://github.com/Hampter-0/AeroStat).

</div>

## Writing

The landing page is `docs/index.md` with the component in `docs/.vitepress/theme/components/Landing.vue`. Every docs page is a Markdown file in `docs/docs/`. The sidebar is in `docs/.vitepress/config.mts`.

```bash
npm install
npm run dev
```
