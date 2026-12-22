'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { getIconMeta } = require('./docs-meta');

const ROOT = path.resolve(__dirname, '..');
const SITE_ORIGIN = 'https://saurabh.app/scholaricons';
const LAST_MOD = '2026-12-23';

function parseArgs(argv) {
  const args = { out: path.join(ROOT, '_site'), homeOnly: false, copyAssets: false };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out' && argv[i + 1]) {
      args.out = path.resolve(ROOT, argv[i + 1]);
      i += 1;
    } else if (argv[i] === '--home-only') {
      args.homeOnly = true;
    } else if (argv[i] === '--copy-assets') {
      args.copyAssets = true;
    }
  }
  return args;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

function toCamelCase(name) {
  return name.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
}

function formatCodepoint(value) {
  return 'U+' + Number(value).toString(16).toUpperCase().padStart(4, '0');
}

function formatCssHex(value) {
  return Number(value).toString(16).toLowerCase().padStart(4, '0');
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, 'utf8');
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

const FAQ_ITEMS = [
  {
    q: 'What is Scholaricons?',
    a: 'Scholaricons is an open-source icon font and SVG set for academic and scholarly websites, with icons for platforms such as ORCID, Google Scholar, arXiv, Zenodo and OSF. It is a maintained successor to Academicons.'
  },
  {
    q: 'Is Scholaricons a replacement for Academicons?',
    a: 'Yes. Scholaricons is a maintained fork of Academicons and keeps the same ai ai-* class names, so most sites can switch by changing the package or CDN link.'
  },
  {
    q: 'How do I migrate from Academicons to Scholaricons?',
    a: 'Replace the Academicons stylesheet or package with @scholaricons/icons, keep your existing ai ai-* markup, then check the changelog for newly added icons. Legacy U+E900–U+E9FE codepoints are preserved.'
  },
  {
    q: 'How do I install Scholaricons?',
    a: 'Run pnpm add @scholaricons/icons (or npm install @scholaricons/icons), or load the stylesheet from jsDelivr: https://cdn.jsdelivr.net/npm/@scholaricons/icons@1.0.2/css/scholaricons.min.css.'
  },
  {
    q: 'How do I use an ORCID icon on my website?',
    a: 'Add <i class="ai ai-orcid" aria-hidden="true"></i> after loading the Scholaricons stylesheet, or import the SVG module with import orcid from \'@scholaricons/icons/orcid\'.'
  },
  {
    q: 'Can I use Scholaricons with React, Vue or Svelte?',
    a: 'Yes. Import individual SVG modules (tree-shakable ESM), or use the Iconify JSON collection (scholaricons) with the Iconify component for your framework.'
  },
  {
    q: 'Is Scholaricons free for commercial use?',
    a: 'Yes. The icon font and SVG icon sources are licensed under SIL OFL 1.1, and the CSS and build code are licensed under MIT, both of which permit commercial use. Brand logos remain trademarks of their owners.'
  },
  {
    q: 'How many icons does it include?',
    a: 'Version 1.0.2 includes 220 icons (110 base icons and their -square variants).'
  },
  {
    q: 'Is Scholaricons affiliated with Academicons?',
    a: 'No. It is an independent fork. Credit goes to James Walsh, Katja Bercic and contributors for the original Academicons font.'
  },
  {
    q: 'How do I request a new icon?',
    a: 'Open an issue or pull request on GitHub following CONTRIBUTING.md with a monochrome vector file or high-resolution logo.'
  },
  {
    q: 'Why is it called "Scholaricons" and not "Academicons"?',
    a: 'Under the SIL OFL 1.1 license, "Academicons" is a Reserved Font Name for the original font, so modified versions must use a different name. You may also see the project styled as ScholarIcons.'
  }
];

const SHARED_STYLES = `
    :root {
      color-scheme: light dark;
      --bg: #f6f8fc;
      --surface: #ffffff;
      --surface-2: #f1f5f9;
      --surface-3: #e2e8f0;
      --text: #0f172a;
      --text-soft: #334155;
      --muted: #475569;
      --border: #e2e8f0;
      --border-strong: #cbd5e1;
      --accent: #2563eb;
      --accent-2: #7c3aed;
      --accent-soft: rgba(37, 99, 235, 0.1);
      --accent-contrast: #ffffff;
      --glow-1: rgba(37, 99, 235, 0.12);
      --glow-2: rgba(124, 58, 237, 0.1);
      --card-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
      --hover-shadow: 0 14px 30px -14px rgba(15, 23, 42, 0.35);
      --code-bg: #0f172a;
      --code-text: #e2e8f0;
      --code-muted: #94a3b8;
      --toast-bg: #0f172a;
      --toast-text: #ffffff;
      --header-bg: rgba(246, 248, 252, 0.85);
    }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --bg: #0b1120;
        --surface: #131c31;
        --surface-2: #1e293b;
        --surface-3: #334155;
        --text: #f8fafc;
        --text-soft: #cbd5e1;
        --muted: #a8b8d0;
        --border: #223049;
        --border-strong: #334155;
        --accent: #60a5fa;
        --accent-2: #a78bfa;
        --accent-soft: rgba(96, 165, 250, 0.14);
        --accent-contrast: #0b1120;
        --glow-1: rgba(59, 130, 246, 0.17);
        --glow-2: rgba(139, 92, 246, 0.14);
        --card-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
        --hover-shadow: 0 16px 34px -14px rgba(0, 0, 0, 0.7);
        --code-bg: #050b16;
        --code-text: #e2e8f0;
        --code-muted: #94a3b8;
        --toast-bg: #f8fafc;
        --toast-text: #0f172a;
        --header-bg: rgba(11, 17, 32, 0.85);
      }
    }
    :root[data-theme="dark"] {
      --bg: #0b1120;
      --surface: #131c31;
      --surface-2: #1e293b;
      --surface-3: #334155;
      --text: #f8fafc;
      --text-soft: #cbd5e1;
      --muted: #a8b8d0;
      --border: #223049;
      --border-strong: #334155;
      --accent: #60a5fa;
      --accent-2: #a78bfa;
      --accent-soft: rgba(96, 165, 250, 0.14);
      --accent-contrast: #0b1120;
      --glow-1: rgba(59, 130, 246, 0.17);
      --glow-2: rgba(139, 92, 246, 0.14);
      --card-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
      --hover-shadow: 0 16px 34px -14px rgba(0, 0, 0, 0.7);
      --code-bg: #050b16;
      --code-text: #e2e8f0;
      --code-muted: #94a3b8;
      --toast-bg: #f8fafc;
      --toast-text: #0f172a;
      --header-bg: rgba(11, 17, 32, 0.85);
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      background:
        radial-gradient(ellipse 65% 45% at 10% 0%, var(--glow-1), transparent 65%),
        radial-gradient(ellipse 55% 42% at 100% 8%, var(--glow-2), transparent 65%);
    }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    button, input { font: inherit; }
    [hidden] { display: none !important; }
    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.9em;
    }
    .site-header {
      position: sticky;
      top: 0;
      z-index: 50;
      border-bottom: 1px solid var(--border);
      background: var(--header-bg);
      backdrop-filter: blur(16px) saturate(140%);
      -webkit-backdrop-filter: blur(16px) saturate(140%);
    }
    .header-inner {
      max-width: 1180px;
      min-height: 68px;
      margin: 0 auto;
      padding: 0.75rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      color: var(--text);
      text-decoration: none;
    }
    .brand:hover { text-decoration: none; }
    .brand-mark {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      color: var(--accent-contrast);
      box-shadow: 0 8px 18px -8px rgba(37, 99, 235, 0.7);
    }
    .brand-mark .ai { font-size: 21px; line-height: 1; }
    .brand-text { display: flex; flex-direction: column; line-height: 1.2; }
    .brand-name { font-weight: 750; letter-spacing: -0.02em; font-size: 1.05rem; }
    .brand-tag { font-size: 0.76rem; color: var(--muted); }
    .top-links { display: flex; align-items: center; gap: 0.25rem; flex-wrap: wrap; }
    .top-links a {
      padding: 0.45rem 0.75rem;
      border-radius: 8px;
      color: var(--text-soft);
      font-size: 0.88rem;
      font-weight: 550;
    }
    .top-links a:hover,
    .top-links a.active {
      background: var(--surface-2);
      color: var(--text);
      text-decoration: none;
    }
    .top-links a.active {
      color: var(--accent);
      font-weight: 650;
    }
    .back-to-top {
      position: fixed;
      right: 1.5rem;
      bottom: 1.5rem;
      z-index: 90;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.55rem 0.9rem;
      border-radius: 999px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text);
      font-size: 0.82rem;
      font-weight: 650;
      box-shadow: var(--hover-shadow);
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transform: translateY(8px);
      transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s ease;
    }
    .back-to-top.show { opacity: 1; visibility: visible; transform: translateY(0); }
    .back-to-top:hover { border-color: var(--accent); color: var(--accent); text-decoration: none; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 1.25rem; }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.65rem 1.05rem;
      border-radius: 10px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text);
      font-weight: 600;
      font-size: 0.9rem;
      cursor: pointer;
      transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
    }
    .btn:hover { text-decoration: none; transform: translateY(-1px); border-color: var(--accent); }
    .btn.primary {
      background: var(--accent);
      border-color: var(--accent);
      color: var(--accent-contrast);
      box-shadow: 0 8px 20px -10px rgba(37, 99, 235, 0.85);
    }
    .copy-btn {
      padding: 0.35rem 0.65rem;
      border-radius: 7px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-soft);
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
    }
    .copy-btn:hover { border-color: var(--accent); color: var(--text); }
    .copy-btn.active {
      background: var(--accent);
      border-color: var(--accent);
      color: var(--accent-contrast);
    }
    .snippet {
      background: var(--code-bg);
      color: var(--code-text);
      border-radius: 12px;
      border: 1px solid rgba(148, 163, 184, 0.18);
      overflow: hidden;
      margin-top: 0.75rem;
    }
    .snippet-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.45rem 0.85rem;
      border-bottom: 1px solid rgba(148, 163, 184, 0.14);
      font-size: 0.75rem;
      color: var(--code-muted);
      font-weight: 600;
    }
    .snippet pre {
      margin: 0;
      padding: 0.8rem 0.9rem;
      overflow-x: auto;
      font-size: 0.83rem;
      line-height: 1.5;
    }
    .site-footer {
      max-width: 1180px;
      margin: 4rem auto 0;
      padding: 2rem 1.25rem 3rem;
      border-top: 1px solid var(--border);
      color: var(--text-soft);
      font-size: 0.94rem;
    }
    .footer-top {
      display: flex;
      justify-content: space-between;
      gap: 1rem 2rem;
      flex-wrap: wrap;
      margin-bottom: 1rem;
    }
    .footer-brand { color: var(--text); font-weight: 750; font-size: 1rem; }
    .footer-links { display: flex; flex-wrap: wrap; gap: 0.45rem 1.1rem; font-weight: 600; }
    .credit { max-width: 920px; margin: 0.5rem 0 0; line-height: 1.7; color: var(--text-soft); }
    .table-wrap {
      width: 100%;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface);
    }
    .table-wrap table.data-table { border: none; border-radius: 0; min-width: 600px; }
    th.col-highlight, td.col-highlight {
      background: var(--accent-soft);
      font-weight: 600;
    }
    .chk { color: #16a34a; font-weight: 700; margin-right: 0.3rem; }
    .crs { color: #dc2626; font-weight: 700; margin-right: 0.3rem; }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) .chk { color: #4ade80; }
      :root:not([data-theme="light"]) .crs { color: #f87171; }
    }
    :root[data-theme="dark"] .chk { color: #4ade80; }
    :root[data-theme="dark"] .crs { color: #f87171; }
    .toast {
      position: fixed;
      left: 50%;
      bottom: 1.5rem;
      z-index: 100;
      max-width: calc(100vw - 2rem);
      padding: 0.65rem 1rem;
      border-radius: 999px;
      background: var(--toast-bg);
      color: var(--toast-text);
      box-shadow: 0 12px 30px -10px rgba(0, 0, 0, 0.55);
      font-size: 0.82rem;
      font-weight: 600;
      opacity: 0;
      visibility: hidden;
      transform: translate(-50%, 10px);
      transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s ease;
      pointer-events: none;
    }
    .toast.show { opacity: 1; visibility: visible; transform: translate(-50%, 0); }
    .prose-section {
      max-width: 1180px;
      margin: 3rem auto 0;
      padding: 0 1.25rem;
    }
    .prose-section h2 {
      font-size: 1.55rem;
      letter-spacing: -0.02em;
      margin: 0 0 0.75rem;
    }
    .prose-section h3 {
      font-size: 1.1rem;
      margin: 1.25rem 0 0.4rem;
    }
    .card-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: var(--card-shadow);
    }
    .two-col {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.25rem;
    }
    table.data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
    }
    table.data-table th,
    table.data-table td {
      text-align: left;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    table.data-table th {
      background: var(--surface-2);
      font-weight: 650;
      color: var(--text);
    }
    table.data-table tr:last-child td { border-bottom: none; }
    .breadcrumb {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      font-size: 0.85rem;
      color: var(--muted);
      margin: 1.75rem 0 0.75rem;
    }
    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      *, *::before, *::after { transition-duration: 0.01ms !important; }
    }
`;

function renderHeader(prefix, version) {
  return `  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="${prefix}index.html" aria-label="Scholaricons home">
        <span class="brand-mark" aria-hidden="true"><i class="ai ai-open-access"></i></span>
        <span class="brand-text">
          <span class="brand-name">Scholaricons</span>
          <span class="brand-tag">v${escapeHtml(version)} · academic icon font &amp; SVG set</span>
        </span>
      </a>
      <nav class="top-links" aria-label="Primary">
        <a href="${prefix}index.html#icons" data-nav="icons">Icons</a>
        <a href="${prefix}index.html#why" data-nav="why">Why</a>
        <a href="${prefix}index.html#migrate" data-nav="migrate">Migrate</a>
        <a href="${prefix}index.html#comparison" data-nav="comparison">Compare</a>
        <a href="${prefix}index.html#faq" data-nav="faq">FAQ</a>
        <a href="${prefix}changelog/">Changelog</a>
        <a href="https://github.com/saurabhsharma2u/scholaricons" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.npmjs.com/package/@scholaricons/icons" target="_blank" rel="noopener">npm</a>
      </nav>
    </div>
  </header>`;
}

function renderFooter(prefix, version) {
  return `  <footer class="site-footer">
    <div class="footer-top">
      <span class="footer-brand">Scholaricons (v${escapeHtml(version)})</span>
      <nav class="footer-links" aria-label="Project links">
        <a href="${prefix}migrate-from-academicons/">Migration guide</a>
        <a href="${prefix}changelog/">Changelog</a>
        <a href="${prefix}llms.txt">llms.txt</a>
        <a href="${prefix}sitemap.xml">Sitemap</a>
        <a href="${prefix}sprite.svg">SVG sprite</a>
        <a href="${prefix}iconify.json">Iconify JSON</a>
        <a href="https://github.com/saurabhsharma2u/scholaricons" target="_blank" rel="noopener">GitHub</a>
        <a href="https://github.com/saurabhsharma2u/scholaricons/blob/master/LICENSE" target="_blank" rel="noopener">License</a>
        <a href="https://github.com/saurabhsharma2u/scholaricons/blob/master/CONTRIBUTING.md" target="_blank" rel="noopener">Contributing</a>
        <a href="https://github.com/saurabhsharma2u/scholaricons/blob/master/CODEPOINTS.md" target="_blank" rel="noopener">Codepoints</a>
        <a href="https://www.npmjs.com/package/@scholaricons/icons" target="_blank" rel="noopener">npm</a>
        <a href="https://www.jsdelivr.net/package/npm/@scholaricons/icons" target="_blank" rel="noopener">jsDelivr</a>
      </nav>
    </div>
    <p class="credit">Maintained by <a href="https://saurabh.app/" target="_blank" rel="noopener">Saurabh Sharma</a>. Last updated: ${LAST_MOD}. Scholaricons is a maintained fork of the <a href="https://github.com/jpswalsh/academicons" target="_blank" rel="noopener">Academicons</a> project (inactive since September 2025). Original font by James Walsh, Katja Bercic and contributors; the upstream Reserved Font Name “Academicons” is credited in the license.</p>
    <p class="credit">Scholaricons is not affiliated with or endorsed by the upstream Academicons project. All product names, logos, and brands are trademarks of their respective owners.</p>
  </footer>`;
}

function renderHead({ title, description, canonical, cssPrefix, fontPrefix, ogType = 'website', jsonLd }) {
  return `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="theme-color" content="#f6f8fc" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0b1120" media="(prefers-color-scheme: dark)">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <meta property="og:type" content="${escapeHtml(ogType)}">
  <meta property="og:site_name" content="Scholaricons">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${SITE_ORIGIN}/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${SITE_ORIGIN}/og.png">
  <link rel="preload" href="${fontPrefix}fonts/scholaricons.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${cssPrefix}css/scholaricons.min.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>${SHARED_STYLES}`;
}

function buildHomePage(icons, version) {
  const iconCount = icons.length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: 'Scholaricons',
        description: 'Open-source icon font and SVG set for academic and scholarly websites.',
        inLanguage: 'en'
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${SITE_ORIGIN}/#software`,
        name: 'Scholaricons',
        alternateName: ['ScholarIcons', '@scholaricons/icons'],
        description: `A maintained, open-source icon font and tree-shakable SVG set with ${iconCount} icons for research platforms, publishers, repositories and scholarly organisations. Successor to Academicons.`,
        codeRepository: 'https://github.com/saurabhsharma2u/scholaricons',
        programmingLanguage: ['CSS', 'JavaScript', 'SVG'],
        runtimePlatform: 'Web',
        version,
        license: 'https://github.com/saurabhsharma2u/scholaricons/blob/master/LICENSE',
        url: `${SITE_ORIGIN}/`,
        sameAs: [
          'https://github.com/saurabhsharma2u/scholaricons',
          'https://www.npmjs.com/package/@scholaricons/icons',
          'https://www.jsdelivr.com/package/npm/@scholaricons/icons'
        ],
        author: {
          '@type': 'Person',
          name: 'Saurabh Sharma',
          url: 'https://saurabh.app/'
        },
        isBasedOn: 'https://github.com/jpswalsh/academicons'
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      }
    ]
  };

  const staticGridHtml = icons.map(({ slug, codepoint, meta }) => {
    const safeSlug = escapeHtml(slug);
    const safeName = escapeHtml(meta.displayName);
    const cp = formatCodepoint(codepoint);
    return `        <div class="icon-card" id="${safeSlug}" data-name="${safeSlug}" data-category="${escapeHtml(meta.category)}" data-square="${meta.isSquare}" data-class="ai ai-${safeSlug}">
          <button type="button" class="icon-copy-hit" title="Copy &quot;ai ai-${safeSlug}&quot;" aria-label="Copy class ai ai-${safeSlug}">
            <span class="icon-preview"><i class="ai ai-${safeSlug}" aria-hidden="true"></i></span>
          </button>
          <a class="icon-name" href="icons/${safeSlug}/" title="${safeSlug} — ${safeName}">${safeSlug}</a>
          <span class="icon-code">${cp}</span>
        </div>`;
  }).join('\n');

  const faqHtml = FAQ_ITEMS.map((item, idx) => `        <details class="faq-item"${idx === 0 ? ' open' : ''}>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
${renderHead({
  title: 'Scholaricons: Academic Icon Font & SVG Set (Academicons Successor)',
  description: `Open-source icon font and SVG set with ${iconCount} academic icons: ORCID, Google Scholar, arXiv, Zenodo and more. Maintained Academicons successor. npm and CDN.`,
  canonical: `${SITE_ORIGIN}/`,
  cssPrefix: '',
  fontPrefix: '',
  jsonLd
})}
    .hero {
      max-width: 1180px;
      margin: 0 auto;
      padding: 4rem 1.25rem 2.75rem;
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
      gap: 2.5rem;
      align-items: center;
    }
    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text-soft);
      font-size: 0.78rem;
      font-weight: 600;
      box-shadow: var(--card-shadow);
    }
    .eyebrow-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
    }
    h1 {
      margin: 0.9rem 0 0.75rem;
      font-size: clamp(2.1rem, 4.4vw, 3.2rem);
      line-height: 1.1;
      letter-spacing: -0.035em;
      font-weight: 800;
    }
    h1 span {
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .lede {
      margin: 0 0 1.4rem;
      font-size: 1.05rem;
      color: var(--text-soft);
      max-width: 56ch;
    }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .install-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 1.25rem;
      box-shadow: var(--hover-shadow);
    }
    .install-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .install-title { font-weight: 700; font-size: 0.95rem; }
    .version-pill {
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      background: var(--accent-soft);
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
    }
    .install-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding: 0.6rem 0.8rem;
      border-radius: 10px;
      background: var(--code-bg);
      color: var(--code-text);
    }
    .install-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem 1.2rem;
      margin-top: 0.9rem;
      padding-top: 0.85rem;
      border-top: 1px solid var(--border);
      font-size: 0.82rem;
      color: var(--muted);
    }
    .browser {
      max-width: 1180px;
      margin: 0 auto;
      padding: 1.5rem 1.25rem 1rem;
    }
    .browser-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 1rem;
    }
    .browser-head h2 { margin: 0; font-size: 1.55rem; letter-spacing: -0.02em; }
    .browser-head p { margin: 0.25rem 0 0; color: var(--muted); font-size: 0.92rem; }
    .count { font-size: 0.88rem; font-weight: 600; color: var(--muted); }
    .toolbar {
      position: sticky;
      top: 76px;
      z-index: 30;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      flex-wrap: wrap;
      padding: 0.75rem;
      margin-bottom: 1.25rem;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: var(--header-bg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: var(--card-shadow);
    }
    .search-wrap { position: relative; flex: 1 1 260px; }
    .search-icon {
      position: absolute;
      left: 0.8rem;
      top: 50%;
      width: 16px;
      height: 16px;
      transform: translateY(-50%);
      color: var(--muted);
      pointer-events: none;
    }
    #search {
      width: 100%;
      padding: 0.55rem 0.85rem 0.55rem 2.3rem;
      border-radius: 10px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text);
    }
    #search:focus { outline: 2px solid var(--accent-soft); border-color: var(--accent); }
    .copy-control, .size-control {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.8rem;
      color: var(--muted);
    }
    .size-btn {
      padding: 0.35rem 0.55rem;
      border-radius: 7px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-soft);
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    }
    .size-btn.active { background: var(--accent); border-color: var(--accent); color: var(--accent-contrast); }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
      gap: 0.65rem;
    }
    .grid.hide-squares .icon-card[data-square="true"] {
      display: none;
    }
    .icon-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      min-height: 116px;
      padding: 0.7rem 0.5rem 0.6rem;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--surface);
      box-shadow: var(--card-shadow);
      transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
      text-align: center;
      content-visibility: auto;
      contain-intrinsic-size: 116px;
      scroll-margin-top: 150px;
    }
    .icon-card:target,
    .icon-card.is-target {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-soft);
    }
    .icon-card:hover {
      transform: translateY(-2px);
      border-color: var(--accent);
      box-shadow: var(--hover-shadow);
    }
    .icon-copy-hit {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      flex: 1;
      border: 0;
      background: transparent;
      color: var(--text);
      cursor: pointer;
      padding: 0.15rem 0;
    }
    .icon-preview {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 52px;
      font-size: var(--icon-size, 36px);
      line-height: 1;
    }
    .icon-name {
      display: block;
      max-width: 100%;
      font-size: 0.78rem;
      font-weight: 650;
      color: var(--text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 0.3rem;
    }
    .icon-code { font-size: 0.72rem; color: var(--text-soft); font-family: ui-monospace, monospace; }
    .migration-banner {
      max-width: 1180px;
      margin: 0 auto 0.5rem;
      padding: 0 1.25rem;
    }
    .migration-banner-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem 1.25rem;
      flex-wrap: wrap;
      padding: 0.85rem 1.15rem;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--accent-soft);
      font-size: 0.92rem;
    }
    .migration-banner-inner a { font-weight: 700; white-space: nowrap; }
    .chip-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-bottom: 1rem;
    }
    .chip-btn {
      padding: 0.35rem 0.75rem;
      border-radius: 999px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-soft);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }
    .chip-btn:hover { border-color: var(--accent); color: var(--text); }
    .chip-btn.active {
      background: var(--accent);
      border-color: var(--accent);
      color: var(--accent-contrast);
    }
    .empty {
      max-width: 1180px;
      margin: 1rem auto 2rem;
      padding: 2rem 1.25rem;
      border: 1px dashed var(--border-strong);
      border-radius: 14px;
      color: var(--muted);
      text-align: center;
      background: var(--surface);
    }
    .glance-list {
      list-style: none;
      padding: 0;
      margin: 0.75rem 0 0;
      display: grid;
      gap: 0.4rem;
      font-size: 0.92rem;
    }
    .faq-list { display: grid; gap: 0.65rem; }
    .faq-item {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 0.9rem 1.1rem;
    }
    .faq-item summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      font-weight: 650;
      cursor: pointer;
      list-style: none;
    }
    .faq-item summary::-webkit-details-marker { display: none; }
    .faq-item summary::after {
      content: "+";
      font-size: 1.1rem;
      color: var(--muted);
      flex-shrink: 0;
    }
    .faq-item[open] summary::after { content: "−"; color: var(--accent); }
    .faq-item p { margin: 0.6rem 0 0; color: var(--text-soft); font-size: 0.94rem; }
    @media (max-width: 900px) {
      .hero { grid-template-columns: 1fr; gap: 2rem; padding-top: 2.5rem; }
    }
    @media (max-width: 640px) {
      .toolbar { top: 118px; }
      .grid { grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); }
      .size-control > span { display: none; }
    }
  </style>
</head>
<body>
${renderHeader('', version)}

  <main id="top">
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Maintained Academicons successor · ${iconCount} icons</div>
        <h1>Scholar<span>icons</span>: icons for the scholarly web</h1>
        <p class="lede">A maintained, open-source icon font and tree-shakable SVG set for research platforms, publishers, repositories and academic websites. Drop-in compatible with Academicons.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#icons">Browse all ${iconCount} icons</a>
          <a class="btn" href="migrate-from-academicons/">Migrate from Academicons</a>
          <a class="btn" href="https://github.com/saurabhsharma2u/scholaricons/blob/master/CONTRIBUTING.md" target="_blank" rel="noopener">Contribute an icon</a>
        </div>
      </div>

      <aside class="install-card" id="usage" aria-label="Quick start">
        <div class="install-head">
          <span class="install-title">Quick start</span>
          <span class="version-pill" id="versionBadge">v${escapeHtml(version)}</span>
        </div>
        <div class="install-row">
          <code>pnpm add @scholaricons/icons</code>
          <button type="button" class="copy-btn" data-copy="pnpm add @scholaricons/icons">Copy</button>
        </div>
        <div class="snippet">
          <div class="snippet-bar">
            <span>CDN (jsDelivr)</span>
            <button type="button" class="copy-btn" data-copy="&lt;link rel=&quot;stylesheet&quot; href=&quot;https://cdn.jsdelivr.net/npm/@scholaricons/icons@${escapeHtml(version)}/css/scholaricons.min.css&quot;/&gt;">Copy</button>
          </div>
          <pre><code>&lt;link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@scholaricons/icons@${escapeHtml(version)}/css/scholaricons.min.css"/&gt;</code></pre>
        </div>
        <div class="snippet">
          <div class="snippet-bar">
            <span>HTML usage</span>
            <button type="button" class="copy-btn" data-copy="&lt;i class=&quot;ai ai-orcid&quot; aria-hidden=&quot;true&quot;&gt;&lt;/i&gt;">Copy</button>
          </div>
          <pre><code>&lt;i class="ai ai-orcid" aria-hidden="true"&gt;&lt;/i&gt;
&lt;i class="ai ai-google-scholar-square" aria-hidden="true"&gt;&lt;/i&gt;</code></pre>
        </div>
        <div class="snippet">
          <div class="snippet-bar">
            <span>ESM / SVG usage</span>
            <button type="button" class="copy-btn" data-copy="import orcid from '@scholaricons/icons/orcid';">Copy</button>
          </div>
          <pre><code>import orcid from '@scholaricons/icons/orcid';
import { googleScholar } from '@scholaricons/icons/icons';</code></pre>
        </div>
        <div class="install-meta">
          <span><strong>${iconCount}</strong> icons</span>
          <span><strong>ai</strong> class prefix</span>
          <span><strong>OFL 1.1 &amp; MIT</strong></span>
        </div>
      </aside>
    </section>

    <div class="migration-banner" role="region" aria-label="Academicons migration">
      <div class="migration-banner-inner">
        <span><strong>Coming from Academicons?</strong> Keep your <code>ai ai-*</code> classes and switch in one line.</span>
        <a href="migrate-from-academicons/">Migration guide &rarr;</a>
      </div>
    </div>

    <section class="browser" id="icons" aria-labelledby="icons-title">
      <div class="browser-head">
        <div>
          <h2 id="icons-title">Browse all ${iconCount} icons</h2>
          <p>Click an icon to copy its class, Iconify name, ESM import or SVG. Click the icon name for its dedicated page.</p>
        </div>
        <div class="count" id="count" aria-live="polite">${Math.round(iconCount / 2)} icons (${iconCount} with square variants)</div>
      </div>

      <div class="chip-bar" role="group" aria-label="Filter by category">
        <button type="button" class="chip-btn active" data-cat="all" aria-pressed="true">All</button>
        <button type="button" class="chip-btn" data-cat="Identifiers & Credentials" aria-pressed="false">Identity</button>
        <button type="button" class="chip-btn" data-cat="Research Profiles" aria-pressed="false">Profiles</button>
        <button type="button" class="chip-btn" data-cat="Preprints & Repositories" aria-pressed="false">Repositories</button>
        <button type="button" class="chip-btn" data-cat="Publishers & Societies" aria-pressed="false">Publishers</button>
        <button type="button" class="chip-btn" data-cat="Open Science & Badges" aria-pressed="false">Open Science</button>
        <button type="button" class="chip-btn" data-cat="Research Communities" aria-pressed="false">Communities</button>
        <button type="button" class="chip-btn" data-cat="Tools & Platforms" aria-pressed="false">Tools</button>
      </div>

      <div class="toolbar">
        <div class="search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.2-3.2"></path>
          </svg>
          <input type="search" id="search" placeholder="Filter ${iconCount} icons by name… (press /)" autocomplete="off" spellcheck="false" aria-label="Filter icons by name">
        </div>
        <button type="button" class="copy-btn" id="squareToggle" aria-pressed="false">Show square variants</button>
        <div class="copy-control" role="group" aria-label="Copy format">
          <span>Copy</span>
          <button type="button" class="copy-btn active" data-format="class" aria-pressed="true">Class</button>
          <button type="button" class="copy-btn" data-format="iconify" aria-pressed="false">Iconify</button>
          <button type="button" class="copy-btn" data-format="esm" aria-pressed="false">ESM</button>
          <button type="button" class="copy-btn" data-format="svg" aria-pressed="false">SVG</button>
        </div>
        <div class="size-control" role="group" aria-label="Icon preview size">
          <span>Size</span>
          <button type="button" class="size-btn" data-size="24" aria-pressed="false">24</button>
          <button type="button" class="size-btn active" data-size="36" aria-pressed="true">36</button>
          <button type="button" class="size-btn" data-size="48" aria-pressed="false">48</button>
          <button type="button" class="size-btn" data-size="64" aria-pressed="false">64</button>
        </div>
      </div>

      <noscript><p>JavaScript is disabled. All ${iconCount} icons are listed below; click any icon name to view copyable HTML, ESM, SVG and Iconify snippets.</p></noscript>

      <div class="grid hide-squares" id="iconGrid" style="--icon-size: 36px">
${staticGridHtml}
      </div>
      <div class="empty" id="emptyState" hidden>
        <strong id="emptyTitle">No matching icons</strong>
        <span id="emptyMessage">Try a different search term or browse all icons.</span>
      </div>
    </section>

    <section class="prose-section" id="why" aria-labelledby="why-title">
      <h2 id="why-title">Why Scholaricons</h2>
      <div class="two-col">
        <div class="card-panel">
          <ul>
            <li><strong>Maintained:</strong> active fork of Academicons, which has been inactive since September 2025.</li>
            <li><strong>Drop-in compatible:</strong> keeps the <code>ai ai-*</code> class prefix and frozen legacy codepoints (<code>U+E900–U+E9FE</code>), so existing markup keeps working.</li>
            <li><strong>Modern delivery:</strong> icon font, tree-shakable SVG/ESM modules, SVG sprite and Iconify JSON.</li>
            <li><strong>Built for academia:</strong> ORCID, Google Scholar, arXiv, Zenodo, OSF, OpenAlex, Software Heritage, Wikidata, publishers and repositories.</li>
            <li><strong>Open source:</strong> icon font and SVG sources under SIL OFL 1.1; CSS and build scripts under MIT.</li>
          </ul>
        </div>
        <div class="card-panel">
          <h3 style="margin-top:0">Scholaricons at a glance</h3>
          <ul class="glance-list">
            <li><strong>What:</strong> Open-source academic icon font and SVG set</li>
            <li><strong>Icons:</strong> ${iconCount} (v${escapeHtml(version)})</li>
            <li><strong>Install:</strong> <code>pnpm add @scholaricons/icons</code></li>
            <li><strong>CSS prefix:</strong> <code>ai ai-*</code></li>
            <li><strong>Formats:</strong> Font (WOFF2/WOFF/TTF/EOT), SVG, ESM, Sprite, Iconify JSON</li>
            <li><strong>License:</strong> SIL OFL 1.1 (font &amp; SVGs) &amp; MIT (CSS &amp; code)</li>
            <li><strong>Successor to:</strong> Academicons (inactive since September 2025)</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="prose-section" id="migrate" aria-labelledby="migrate-title">
      <h2 id="migrate-title">Migrate from Academicons</h2>
      <div class="card-panel">
        <p>Scholaricons keeps the exact <code>ai ai-*</code> class names and legacy <code>U+E900–U+E9FE</code> codepoints from Academicons 1.9.x. Most websites can switch in one step by replacing the stylesheet or npm package, with zero HTML changes.</p>
        <p><a class="btn primary" href="migrate-from-academicons/">Read the full migration guide</a></p>
      </div>
    </section>

    <section class="prose-section" id="comparison" aria-labelledby="comparison-title">
      <h2 id="comparison-title">Academic icon sets compared</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th class="col-highlight">Scholaricons</th>
              <th>Academicons</th>
              <th>Font Awesome</th>
              <th>Simple Icons</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Maintenance status</td>
              <td class="col-highlight"><span class="chk">&#10003;</span>Active (v${escapeHtml(version)})</td>
              <td><span class="crs">&#10005;</span>Inactive (Sept 2025)</td>
              <td><span class="chk">&#10003;</span>Active</td>
              <td><span class="chk">&#10003;</span>Active</td>
            </tr>
            <tr>
              <td>Academic focus (ORCID, arXiv, Zenodo, OpenAlex)</td>
              <td class="col-highlight"><span class="chk">&#10003;</span>Dedicated (${iconCount} icons)</td>
              <td><span class="chk">&#10003;</span>Dedicated (frozen)</td>
              <td>Partial (a few brands)</td>
              <td><span class="crs">&#10005;</span>General brands only</td>
            </tr>
            <tr>
              <td><code>ai ai-*</code> CSS compatibility</td>
              <td class="col-highlight"><span class="chk">&#10003;</span>Drop-in</td>
              <td><span class="chk">&#10003;</span>Yes</td>
              <td><span class="crs">&#10005;</span>No</td>
              <td><span class="crs">&#10005;</span>No</td>
            </tr>
            <tr>
              <td>Tree-shakable ESM + Iconify JSON</td>
              <td class="col-highlight"><span class="chk">&#10003;</span>Included</td>
              <td><span class="crs">&#10005;</span>No</td>
              <td>Paid / Pro for full</td>
              <td><span class="chk">&#10003;</span>SVG / ESM</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="prose-section" id="accessibility" aria-labelledby="a11y-title">
      <h2 id="a11y-title">Accessibility notes</h2>
      <div class="card-panel">
        <p>Icons are decorative by default. Add <code>aria-hidden="true"</code> when the icon sits next to visible text. For icon-only links, give the link an accessible name:</p>
        <div class="snippet">
          <div class="snippet-bar">
            <span>Accessible icon-only link</span>
            <button type="button" class="copy-btn" data-copy="&lt;a href=&quot;https://orcid.org/0000-0000-0000-0000&quot; aria-label=&quot;ORCID profile&quot;&gt;&lt;i class=&quot;ai ai-orcid&quot; aria-hidden=&quot;true&quot;&gt;&lt;/i&gt;&lt;/a&gt;">Copy</button>
          </div>
          <pre><code>&lt;a href="https://orcid.org/0000-0000-0000-0000" aria-label="ORCID profile"&gt;
  &lt;i class="ai ai-orcid" aria-hidden="true"&gt;&lt;/i&gt;
&lt;/a&gt;</code></pre>
        </div>
      </div>
    </section>

    <section class="prose-section" id="licensing" aria-labelledby="license-title">
      <h2 id="license-title">Licensing</h2>
      <table class="data-table">
        <thead>
          <tr>
            <th>Asset</th>
            <th>License</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Icon font &amp; SVG icon sources</td>
            <td><a href="https://github.com/saurabhsharma2u/scholaricons/blob/master/LICENSE" target="_blank" rel="noopener">SIL OFL 1.1</a></td>
          </tr>
          <tr>
            <td>CSS, LESS, SASS &amp; build scripts</td>
            <td><a href="https://github.com/saurabhsharma2u/scholaricons/blob/master/LICENSE-MIT" target="_blank" rel="noopener">MIT License</a></td>
          </tr>
          <tr>
            <td>Documentation</td>
            <td><a href="http://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a></td>
          </tr>
          <tr>
            <td>Brand logos</td>
            <td>Trademarks belong to their respective owners; icons are provided to identify links to those services.</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="prose-section" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently asked questions</h2>
      <div class="faq-list">
${faqHtml}
      </div>
    </section>

    <section class="prose-section" id="release" aria-labelledby="release-title">
      <h2 id="release-title">Latest release &amp; contribute</h2>
      <div class="two-col">
        <div class="card-panel">
          <h3 style="margin-top:0">v${escapeHtml(version)} (${LAST_MOD})</h3>
          <p>Added 56 new icons (28 base icons and their <code>-square</code> variants, bringing the total to 220), clarified cross-origin sprite and Iconify usage, and bumped CI Python dependencies.</p>
          <p><a href="changelog/">View full changelog</a></p>
        </div>
        <div class="card-panel">
          <h3 style="margin-top:0">Request or contribute an icon</h3>
          <p>Missing a scholarly platform, repository or society? Open an issue or pull request on GitHub with a monochrome SVG.</p>
          <p><a href="https://github.com/saurabhsharma2u/scholaricons/issues" target="_blank" rel="noopener">Open an issue on GitHub</a></p>
        </div>
      </div>
    </section>
  </main>

${renderFooter('', version)}

  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <a href="#top" class="back-to-top" id="backToTop" aria-label="Back to top">&uarr; Top</a>

  <script>
    const grid = document.getElementById('iconGrid');
    const count = document.getElementById('count');
    const search = document.getElementById('search');
    const squareToggle = document.getElementById('squareToggle');
    const emptyState = document.getElementById('emptyState');
    const toast = document.getElementById('toast');
    const cards = Array.from(grid.querySelectorAll('.icon-card'));
    let copyFormat = 'class';
    let activeCategory = 'all';
    let showSquares = false;
    const svgCache = new Map();
    let toastTimer = null;

    function applyFilters() {
      const query = search.value.trim().toLowerCase();
      const forceShowSquares = showSquares || query.includes('square');
      grid.classList.toggle('hide-squares', !forceShowSquares);
      let visible = 0;
      for (const card of cards) {
        const isSquare = card.dataset.square === 'true';
        const matchCat = activeCategory === 'all' || card.dataset.category === activeCategory;
        const matchQuery = !query || card.dataset.name.toLowerCase().includes(query) || card.dataset.category.toLowerCase().includes(query);
        const matchSquare = forceShowSquares || !isSquare;
        const show = matchCat && matchQuery;
        card.hidden = !show;
        if (show && matchSquare) visible += 1;
      }
      if (!query && activeCategory === 'all' && !forceShowSquares) {
        count.textContent = visible + ' icons (' + cards.length + ' with square variants)';
      } else {
        count.textContent = visible === cards.length ? cards.length + ' icons' : visible + ' of ' + cards.length + ' icons';
      }
      grid.hidden = visible === 0;
      emptyState.hidden = visible !== 0;
    }

    function toCamelCase(name) {
      return name.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
    }

    function getCopyPreview(name) {
      switch (copyFormat) {
        case 'iconify': return 'scholaricons:' + name;
        case 'esm': return "import " + toCamelCase(name) + " from '@scholaricons/icons/" + name + "';";
        case 'svg': return 'svg/' + name + '.svg';
        default: return 'ai ai-' + name;
      }
    }

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
    }

    async function copyText(text, label) {
      try {
        await navigator.clipboard.writeText(text);
      } catch (err) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
      }
      showToast(label ? 'Copied ' + label + ' to clipboard' : 'Copied "' + text + '" to clipboard');
    }

    async function copyIcon(name) {
      if (copyFormat !== 'svg') return copyText(getCopyPreview(name));
      try {
        let svg = svgCache.get(name);
        if (!svg) {
          const resp = await fetch('svg/' + encodeURIComponent(name) + '.svg');
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          svg = await resp.text();
          svgCache.set(name, svg);
        }
        await copyText(svg.trim(), name + '.svg');
      } catch (err) {
        showToast('Unable to load ' + name + '.svg');
      }
    }

    grid.addEventListener('click', (event) => {
      const hit = event.target.closest('.icon-copy-hit');
      if (!hit) return;
      const card = hit.closest('.icon-card');
      if (card) {
        history.replaceState(null, '', '#' + card.dataset.name);
        cards.forEach((c) => c.classList.toggle('is-target', c === card));
        copyIcon(card.dataset.name);
      }
    });

    function focusHashIcon() {
      const slug = location.hash.replace(/^#/, '');
      if (!slug) return;
      const card = document.getElementById(slug);
      if (!card || !card.classList.contains('icon-card')) return;
      if (card.dataset.square === 'true' && !showSquares) {
        showSquares = true;
        squareToggle.classList.add('active');
        squareToggle.setAttribute('aria-pressed', 'true');
        applyFilters();
      }
      cards.forEach((c) => c.classList.toggle('is-target', c === card));
      card.scrollIntoView({ block: 'center' });
    }
    window.addEventListener('hashchange', focusHashIcon);
    focusHashIcon();

    const backToTop = document.getElementById('backToTop');
    const navLinks = Array.from(document.querySelectorAll('.top-links a[data-nav]'));
    const observedSections = navLinks
      .map((a) => document.getElementById(a.dataset.nav))
      .filter(Boolean);

    function updateScrollUI() {
      if (backToTop) backToTop.classList.toggle('show', window.scrollY > 400);
      let currentId = observedSections[0] ? observedSections[0].id : '';
      for (const sec of observedSections) {
        if (sec.getBoundingClientRect().top <= 160) currentId = sec.id;
      }
      for (const link of navLinks) {
        const active = link.dataset.nav === currentId;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-copy]');
      if (button) copyText(button.dataset.copy);
    });

    search.addEventListener('input', applyFilters);

    squareToggle.addEventListener('click', () => {
      showSquares = !showSquares;
      squareToggle.classList.toggle('active', showSquares);
      squareToggle.setAttribute('aria-pressed', String(showSquares));
      applyFilters();
    });

    document.querySelectorAll('.chip-btn').forEach((button) => {
      button.addEventListener('click', () => {
        activeCategory = button.dataset.cat;
        document.querySelectorAll('.chip-btn').forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        applyFilters();
      });
    });

    document.querySelectorAll('.copy-control .copy-btn').forEach((button) => {
      button.addEventListener('click', () => {
        copyFormat = button.dataset.format;
        document.querySelectorAll('.copy-control .copy-btn').forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        for (const card of cards) {
          const hit = card.querySelector('.icon-copy-hit');
          if (hit) hit.title = 'Copy "' + getCopyPreview(card.dataset.name) + '"';
        }
      });
    });

    document.querySelectorAll('.size-btn').forEach((button) => {
      button.addEventListener('click', () => {
        const size = Number(button.dataset.size);
        grid.style.setProperty('--icon-size', size + 'px');
        document.querySelectorAll('.size-btn').forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && document.activeElement !== search) {
        event.preventDefault();
        search.focus();
      } else if (event.key === 'Escape' && document.activeElement === search && search.value) {
        search.value = '';
        search.dispatchEvent(new Event('input'));
      }
    });
  </script>
</body>
</html>
`;
}

function buildIconPage(icon, index, allIcons, version) {
  const { slug, codepoint, meta, svgContent } = icon;
  const camel = toCamelCase(slug);
  const cp = formatCodepoint(codepoint);
  const cssHex = formatCssHex(codepoint);
  const isLegacy = codepoint >= 0xe900 && codepoint <= 0xe9fe;
  const counterpartSlug = meta.isSquare ? meta.base : `${meta.base}-square`;
  const counterpart = allIcons.find((i) => i.slug === counterpartSlug);
  const sameCategory = allIcons
    .filter((i) => i.slug !== slug && i.slug !== counterpartSlug && i.meta.category === meta.category && !i.meta.isSquare)
    .slice(0, 5);
  const related = [counterpart, ...sameCategory].filter(Boolean);

  const prevIcon = index > 0 ? allIcons[index - 1] : null;
  const nextIcon = index < allIcons.length - 1 ? allIcons[index + 1] : null;

  const title = `${meta.displayName} icon (ai-${slug}) | Scholaricons`;
  const description = `Use the ${meta.displayName} icon in your site: font class ai ai-${slug}, SVG, ESM import and Iconify. Free, open-source, part of Scholaricons.`;
  const canonical = `${SITE_ORIGIN}/icons/${slug}/`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Scholaricons', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Icons', item: `${SITE_ORIGIN}/#icons` },
          { '@type': 'ListItem', position: 3, name: `${meta.displayName} icon`, item: canonical }
        ]
      },
      {
        '@type': 'WebPage',
        name: title,
        url: canonical,
        description,
        isPartOf: { '@id': `${SITE_ORIGIN}/#software` }
      }
    ]
  };

  const relatedHtml = related.map((rel) => `        <a class="rel-card" href="../${escapeHtml(rel.slug)}/">
          <i class="ai ai-${escapeHtml(rel.slug)}" aria-hidden="true"></i>
          <span>${escapeHtml(rel.meta.displayName)}</span>
        </a>`).join('\n');

  const htmlSnippet = `<i class="ai ai-${slug}" aria-hidden="true"></i>`;
  const esmSnippet = `import ${camel} from '@scholaricons/icons/${slug}';`;
  const spriteSnippet = `<svg aria-hidden="true" width="24" height="24"><use href="sprite.svg#ai-${slug}"></use></svg>`;
  const iconifySnippet = `scholaricons:${slug}`;
  const cssSnippet = `.my-icon::before { font-family: 'ScholarIcons'; content: "\\${cssHex}"; }`;
  const a11ySnippet = `<a href="https://example.org" aria-label="${meta.displayName}">\n  <i class="ai ai-${slug}" aria-hidden="true"></i>\n</a>`;

  return `<!DOCTYPE html>
<html lang="en">
${renderHead({
  title,
  description,
  canonical,
  cssPrefix: '../../',
  fontPrefix: '../../',
  jsonLd
})}
    .icon-hero {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 2rem;
      align-items: center;
      margin: 1rem 0 2rem;
    }
    .preview-box {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1.25rem;
      padding: 1.5rem 2rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      box-shadow: var(--card-shadow);
    }
    .preview-size {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.4rem;
      color: var(--muted);
      font-size: 0.75rem;
    }
    .preview-size svg { fill: currentColor; color: var(--text); }
    .meta-pills { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 0.75rem 0; }
    .pill {
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-size: 0.8rem;
      font-weight: 600;
    }
    .rel-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 0.75rem;
      margin-top: 0.75rem;
    }
    .rel-card {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      padding: 0.75rem 0.9rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      color: var(--text);
      font-size: 0.86rem;
      font-weight: 600;
    }
    .rel-card:hover { border-color: var(--accent); text-decoration: none; }
    .rel-card .ai { font-size: 1.35rem; }
    .pager {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 2.5rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border);
    }
    @media (max-width: 760px) {
      .icon-hero { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
${renderHeader('../../', version)}

  <main class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../../index.html">Scholaricons</a>
      <span aria-hidden="true">/</span>
      <a href="../../index.html#icons">Icons</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${escapeHtml(meta.displayName)}</span>
    </nav>

    <section class="icon-hero">
      <div class="preview-box" aria-label="Icon preview at 24, 48, and 64 pixels">
        <div class="preview-size">
          ${svgContent.replace(/width="[^"]*"/, 'width="24"').replace(/height="[^"]*"/, 'height="24"')}
          <span>24px</span>
        </div>
        <div class="preview-size">
          ${svgContent.replace(/width="[^"]*"/, 'width="48"').replace(/height="[^"]*"/, 'height="48"')}
          <span>48px</span>
        </div>
        <div class="preview-size">
          ${svgContent.replace(/width="[^"]*"/, 'width="64"').replace(/height="[^"]*"/, 'height="64"')}
          <span>64px</span>
        </div>
      </div>

      <div>
        <h1 style="margin:0 0 0.5rem;font-size:2rem">${escapeHtml(meta.displayName)} icon</h1>
        <div class="meta-pills">
          <span class="pill">Class: <code>ai ai-${escapeHtml(slug)}</code></span>
          <span class="pill">Codepoint: <code>${cp}</code></span>
          <span class="pill">Category: ${escapeHtml(meta.category)}</span>
        </div>
        <p>The <strong>${escapeHtml(meta.displayName)}</strong> icon represents ${escapeHtml(meta.description)} Part of the open-source Scholaricons v${escapeHtml(version)} collection, this monochrome vector icon scales cleanly at any size and inherits text color via <code>currentColor</code>.${meta.isSquare ? ' This is the square badge variant; see the regular outline variant in related icons below.' : ' A square badge variant is also included in the set.'}${isLegacy ? ' Its codepoint (' + cp + ') is preserved from Academicons for drop-in compatibility.' : ''}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.65rem">
          <a class="btn primary" href="../../svg/${escapeHtml(slug)}.svg" download="${escapeHtml(slug)}.svg">Download SVG</a>
          ${isLegacy ? '<a class="btn" href="../../migrate-from-academicons/">Academicons migration guide</a>' : ''}
        </div>
      </div>
    </section>

    <section class="two-col" aria-label="Usage snippets">
      <div class="card-panel">
        <h2 style="margin-top:0;font-size:1.25rem">HTML &amp; CSS font usage</h2>
        <div class="snippet">
          <div class="snippet-bar"><span>HTML class</span><button type="button" class="copy-btn" data-copy="${escapeHtml(htmlSnippet)}">Copy</button></div>
          <pre><code>${escapeHtml(htmlSnippet)}</code></pre>
        </div>
        <div class="snippet">
          <div class="snippet-bar"><span>CSS codepoint</span><button type="button" class="copy-btn" data-copy="${escapeHtml(cssSnippet)}">Copy</button></div>
          <pre><code>${escapeHtml(cssSnippet)}</code></pre>
        </div>
      </div>

      <div class="card-panel">
        <h2 style="margin-top:0;font-size:1.25rem">SVG, ESM &amp; Iconify</h2>
        <div class="snippet">
          <div class="snippet-bar"><span>ESM import</span><button type="button" class="copy-btn" data-copy="${escapeHtml(esmSnippet)}">Copy</button></div>
          <pre><code>${escapeHtml(esmSnippet)}</code></pre>
        </div>
        <div class="snippet">
          <div class="snippet-bar"><span>Iconify name</span><button type="button" class="copy-btn" data-copy="${escapeHtml(iconifySnippet)}">Copy</button></div>
          <pre><code>${escapeHtml(iconifySnippet)}</code></pre>
        </div>
        <div class="snippet">
          <div class="snippet-bar"><span>SVG sprite</span><button type="button" class="copy-btn" data-copy="${escapeHtml(spriteSnippet)}">Copy</button></div>
          <pre><code>${escapeHtml(spriteSnippet)}</code></pre>
        </div>
      </div>
    </section>

    <section class="card-panel" style="margin-top:1.5rem">
      <h2 style="margin-top:0;font-size:1.25rem">Accessibility</h2>
      <p>Use <code>aria-hidden="true"</code> when the icon is decorative, and put an explicit <code>aria-label</code> on icon-only links:</p>
      <div class="snippet">
        <div class="snippet-bar"><span>Accessible link</span><button type="button" class="copy-btn" data-copy="${escapeHtml(a11ySnippet)}">Copy</button></div>
        <pre><code>${escapeHtml(a11ySnippet)}</code></pre>
      </div>
    </section>

    <section style="margin-top:2rem">
      <h2 style="font-size:1.25rem">Related icons</h2>
      <div class="rel-grid">
${relatedHtml}
      </div>
    </section>

    <nav class="pager" aria-label="Icon pagination">
      <div>${prevIcon ? `<a href="../${escapeHtml(prevIcon.slug)}/">&larr; ${escapeHtml(prevIcon.meta.displayName)}</a>` : ''}</div>
      <div><a href="../../index.html#icons">All ${allIcons.length} icons</a></div>
      <div>${nextIcon ? `<a href="../${escapeHtml(nextIcon.slug)}/">${escapeHtml(nextIcon.meta.displayName)} &rarr;</a>` : ''}</div>
    </nav>
  </main>

${renderFooter('../../', version)}

  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <a href="#top" class="back-to-top" id="backToTop" aria-label="Back to top">&uarr; Top</a>
  <script>
    const toast = document.getElementById('toast');
    let toastTimer = null;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
    }
    document.addEventListener('click', async (event) => {
      const btn = event.target.closest('[data-copy]');
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
      } catch (e) {}
      showToast('Copied to clipboard');
    });
  </script>
</body>
</html>
`;
}

function buildMigrationPage(version, iconCount) {
  const title = 'Migrating from Academicons to Scholaricons';
  const description = 'Step-by-step guide to migrating from Academicons to Scholaricons (@scholaricons/icons). Drop-in ai ai-* class and codepoint compatibility.';
  const canonical = `${SITE_ORIGIN}/migrate-from-academicons/`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Scholaricons', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Migrate from Academicons', item: canonical }
        ]
      },
      {
        '@type': 'TechArticle',
        headline: title,
        description,
        url: canonical,
        dateModified: LAST_MOD,
        author: { '@type': 'Person', name: 'Saurabh Sharma', url: 'https://saurabh.app/' }
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en">
${renderHead({ title, description, canonical, cssPrefix: '../', fontPrefix: '../', ogType: 'article', jsonLd })}
  </style>
</head>
<body>
${renderHeader('../', version)}

  <main class="container" style="max-width:860px">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html">Scholaricons</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Migrate from Academicons</span>
    </nav>

    <h1 style="font-size:2.1rem;letter-spacing:-0.03em;margin:0.5rem 0 0.75rem">Migrating from Academicons to Scholaricons</h1>
    <p style="font-size:1.05rem;color:var(--text-soft)">Scholaricons is a maintained fork and drop-in successor to <a href="https://github.com/jpswalsh/academicons" target="_blank" rel="noopener">Academicons</a> (inactive since September 2025). All <code>ai ai-*</code> CSS class names and legacy <code>U+E900–U+E9FE</code> codepoints are preserved.</p>

    <section class="card-panel" style="margin-top:1.5rem">
      <h2 style="margin-top:0">1. Swap the CDN stylesheet (HTML / Jekyll / Hugo / WordPress)</h2>
      <p>Replace your existing Academicons <code>&lt;link&gt;</code> tag with Scholaricons on jsDelivr:</p>
      <div class="snippet">
        <div class="snippet-bar"><span>Before (Academicons)</span></div>
        <pre><code>&lt;link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jpswalsh/academicons@1/css/academicons.min.css"/&gt;</code></pre>
      </div>
      <div class="snippet">
        <div class="snippet-bar"><span>After (Scholaricons)</span></div>
        <pre><code>&lt;link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@scholaricons/icons@${escapeHtml(version)}/css/scholaricons.min.css"/&gt;</code></pre>
      </div>
      <p style="margin-top:0.75rem">Your existing HTML such as <code>&lt;i class="ai ai-orcid"&gt;&lt;/i&gt;</code> and <code>&lt;i class="ai ai-google-scholar"&gt;&lt;/i&gt;</code> works without modification.</p>
    </section>

    <section class="card-panel" style="margin-top:1.5rem">
      <h2 style="margin-top:0">2. Swap the npm / pnpm package</h2>
      <div class="snippet">
        <div class="snippet-bar"><span>Remove old package &amp; install @scholaricons/icons</span></div>
        <pre><code>pnpm remove academicons
pnpm add @scholaricons/icons</code></pre>
      </div>
      <p style="margin-top:0.75rem">Then update your CSS import:</p>
      <div class="snippet">
        <div class="snippet-bar"><span>CSS import</span></div>
        <pre><code>/* Before */
@import "academicons/css/academicons.min.css";

/* After */
@import "@scholaricons/icons/css/scholaricons.min.css";</code></pre>
      </div>
    </section>

    <section class="card-panel" style="margin-top:1.5rem">
      <h2 style="margin-top:0">3. Optional: upgrade to tree-shakable SVGs or Iconify</h2>
      <p>Unlike Academicons, Scholaricons (${iconCount} icons) also ships per-icon ESM modules, an SVG sprite, and an Iconify JSON collection:</p>
      <div class="snippet">
        <div class="snippet-bar"><span>ESM / Iconify</span></div>
        <pre><code>import orcidSvg from '@scholaricons/icons/orcid';
import scholaricons from '@scholaricons/icons/iconify.json' with { type: 'json' };</code></pre>
      </div>
    </section>

    <section class="card-panel" style="margin-top:1.5rem">
      <h2 style="margin-top:0">4. What changed?</h2>
      <ul>
        <li><strong>Same classes &amp; codepoints:</strong> Every icon from Academicons 1.9.x keeps its exact <code>ai-*</code> class and PUA codepoint (<code>U+E900–U+E9FE</code>).</li>
        <li><strong>New icons:</strong> Includes OpenAlex, Software Heritage, Wikidata, and German/Traditional Chinese preregistered badges (<code>U+F101–U+F112</code>).</li>
        <li><strong>Font name:</strong> The internal <code>@font-face</code> family is <code>ScholarIcons</code> (respecting the upstream Reserved Font Name "Academicons" under SIL OFL 1.1).</li>
      </ul>
      <p><a href="../changelog/">See the full changelog &rarr;</a></p>
    </section>
  </main>

${renderFooter('../', version)}
</body>
</html>
`;
}

function buildChangelogPage(version) {
  const title = 'Changelog | Scholaricons';
  const description = 'Release notes and version history for Scholaricons (@scholaricons/icons).';
  const canonical = `${SITE_ORIGIN}/changelog/`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Scholaricons', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Changelog', item: canonical }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en">
${renderHead({ title, description, canonical, cssPrefix: '../', fontPrefix: '../', jsonLd })}
  </style>
</head>
<body>
${renderHeader('../', version)}

  <main class="container" style="max-width:860px">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html">Scholaricons</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Changelog</span>
    </nav>

    <h1 style="font-size:2.1rem;letter-spacing:-0.03em;margin:0.5rem 0 0.75rem">Changelog</h1>
    <p style="color:var(--text-soft)">Release history for <code>@scholaricons/icons</code>.</p>

    <article class="card-panel" id="v1.0.2" style="margin-top:1.5rem">
      <h2 style="margin-top:0">v1.0.2 <span style="font-weight:400;color:var(--muted);font-size:0.95rem">— 2026-12-23</span></h2>
      <ul>
        <li>Added 56 new icons (28 base icons and their <code>-square</code> variants, bringing the total to 220 icons; codepoints <code>U+F113–U+F14A</code>): ACL Anthology, Lacuna, GBIF, VDE, SeamlessAccess, MathSciNet, ORKG, Perma.cc, EcoEvoRxiv, OpenReview, Data Stewardship Wizard, ACS, scite, GND, USENIX, ERC, ReadCube, Pl@ntNet, SciProfiles, Eurographics, Quarto, Instructure, JAMA Network, ISSN, Frontiers, iDiv, ETIS, and IEEE APS.</li>
        <li>Clarified cross-origin <code>sprite.svg</code> and Iconify JSON usage notes in the README and refreshed workflow action pin comments.</li>
        <li>Bumped CI Python parity dependencies (<code>fonttools</code> to <code>4.69.1</code>, <code>pillow</code> to <code>13.0.0</code>).</li>
        <li>Updated docs metadata, icon counts, CDN examples, and citation metadata to <code>1.0.2</code>.</li>
      </ul>
    </article>

    <article class="card-panel" id="v1.0.1" style="margin-top:1.5rem">
      <h2 style="margin-top:0">v1.0.1 <span style="font-weight:400;color:var(--muted);font-size:0.95rem">— 2026-12-17</span></h2>
      <ul>
        <li>Credited Katja Bercic alongside James Walsh in documentation and license headers.</li>
        <li>Shipped <code>LICENSE-MIT</code> in the npm package alongside <code>LICENSE</code> (SIL OFL 1.1).</li>
        <li>Updated package license metadata (<code>OFL-1.1 AND MIT</code>), SVGO float precision (<code>2</code>), and trusted publishing documentation.</li>
      </ul>
    </article>

    <article class="card-panel" id="v1.0.0" style="margin-top:1.5rem">
      <h2 style="margin-top:0">v1.0.0 <span style="font-weight:400;color:var(--muted);font-size:0.95rem">— 2026-12-17</span></h2>
      <ul>
        <li>Initial release of Scholaricons (<code>@scholaricons/icons</code>), a maintained fork of Academicons with 164 icons.</li>
        <li>Modernised build pipeline using <code>fantasticon</code> while preserving <code>ai ai-*</code> CSS classes and frozen <code>U+E900–U+E9FE</code> legacy codepoints.</li>
        <li>Added new icons: Software Heritage (<code>ai-software-heritage</code>), OpenAlex (<code>ai-openalex</code>), Wikidata (<code>ai-wikidata</code>), and German/Traditional Chinese preregistered badges (<code>ai-preregistered-de*</code>, <code>ai-preregistered-tc*</code>).</li>
        <li>Added SVG-first ESM modules (<code>@scholaricons/icons/&lt;name&gt;</code>), TypeScript declarations, SVG sprite (<code>sprite.svg</code>), and Iconify JSON (<code>iconify.json</code>).</li>
        <li>Added automated codepoint parity, geometry parity, and visual shape-diff verification in CI.</li>
      </ul>
    </article>
  </main>

${renderFooter('../', version)}
</body>
</html>
`;
}

function buildSitemap(icons) {
  const urls = [
    `${SITE_ORIGIN}/`,
    `${SITE_ORIGIN}/migrate-from-academicons/`,
    `${SITE_ORIGIN}/changelog/`,
    ...icons.map((i) => `${SITE_ORIGIN}/icons/${i.slug}/`)
  ];
  const entries = urls.map((loc) => `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${LAST_MOD}</lastmod>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildLlmsTxt(version, iconCount) {
  return `# Scholaricons

> Scholaricons is an open-source icon font and tree-shakable SVG set with ${iconCount} icons for academic and scholarly websites (ORCID, Google Scholar, arXiv, Zenodo, OSF, OpenAlex, Wikidata and more). It is a maintained fork and successor of Academicons and keeps the \`ai ai-*\` CSS class prefix for drop-in compatibility.

Key facts:
- Package: @scholaricons/icons (npm), current version ${version}
- Formats: icon font (CSS), SVG, ESM modules, SVG sprite, Iconify JSON
- Font & SVG licence: SIL OFL 1.1; CSS & build scripts: MIT
- Not affiliated with the upstream Academicons project

## Docs
- [Home and icon browser](${SITE_ORIGIN}/): browse and copy icons
- [Migrate from Academicons](${SITE_ORIGIN}/migrate-from-academicons/): step-by-step migration
- [Changelog](${SITE_ORIGIN}/changelog/): release notes
- [Full icon inventory](${SITE_ORIGIN}/llms-full.txt): all ${iconCount} icons in plain Markdown

## Source and packages
- [GitHub](https://github.com/saurabhsharma2u/scholaricons)
- [npm](https://www.npmjs.com/package/@scholaricons/icons)
- [jsDelivr](https://www.jsdelivr.com/package/npm/@scholaricons/icons)
- [Iconify JSON](${SITE_ORIGIN}/iconify.json)
- [SVG sprite](${SITE_ORIGIN}/sprite.svg)
- [Codepoints](https://github.com/saurabhsharma2u/scholaricons/blob/master/CODEPOINTS.md)

## Optional
- [Contributing](https://github.com/saurabhsharma2u/scholaricons/blob/master/CONTRIBUTING.md)
- [Licence](https://github.com/saurabhsharma2u/scholaricons/blob/master/LICENSE)
`;
}

function buildLlmsFullTxt(icons, version) {
  const rows = icons.map(({ slug, codepoint, meta }) => (
    `- \`ai ai-${slug}\` (${formatCodepoint(codepoint)}) — **${meta.displayName}** [${meta.category}]: ${meta.description} (${SITE_ORIGIN}/icons/${slug}/)`
  )).join('\n');

  return `# Scholaricons — Full Reference (v${version})

> Scholaricons is an open-source icon font and tree-shakable SVG set with ${icons.length} icons for academic and scholarly websites. Maintained fork and successor to Academicons (inactive since September 2025).

## Install & Use

\`\`\`sh
pnpm add @scholaricons/icons
\`\`\`

CDN:
\`\`\`html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@scholaricons/icons@${version}/css/scholaricons.min.css">
<i class="ai ai-orcid" aria-hidden="true"></i>
\`\`\`

ESM:
\`\`\`js
import orcid from '@scholaricons/icons/orcid';
\`\`\`

## All ${icons.length} Icons

${rows}
`;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const codepoints = JSON.parse(fs.readFileSync(path.join(ROOT, 'codepoints.json'), 'utf8'));

  const icons = Object.entries(codepoints)
    .map(([slug, codepoint]) => {
      const svgPath = path.join(ROOT, 'svg', `${slug}.svg`);
      const svgContent = fs.existsSync(svgPath) ? fs.readFileSync(svgPath, 'utf8').trim() : '';
      return {
        slug,
        codepoint: Number(codepoint),
        meta: getIconMeta(slug),
        svgContent
      };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));

  if (args.homeOnly) {
    writeFile(path.join(ROOT, 'docs', 'index.html'), buildHomePage(icons, pkg.version));
    console.log(`Updated docs/index.html (${icons.length} icons)`);
    return;
  }

  ensureDir(args.out);
  if (args.copyAssets) {
    for (const dir of ['css', 'fonts', 'svg', 'icons']) {
      copyDir(path.join(ROOT, dir), path.join(args.out, dir));
    }
    for (const file of ['sprite.svg', 'iconify.json', 'codepoints.json']) {
      fs.copyFileSync(path.join(ROOT, file), path.join(args.out, file));
    }
  }

  const ogSrc = path.join(ROOT, 'docs', 'og.png');
  if (fs.existsSync(ogSrc)) {
    fs.copyFileSync(ogSrc, path.join(args.out, 'og.png'));
  }

  writeFile(path.join(args.out, 'index.html'), buildHomePage(icons, pkg.version));
  writeFile(path.join(args.out, 'migrate-from-academicons', 'index.html'), buildMigrationPage(pkg.version, icons.length));
  writeFile(path.join(args.out, 'changelog', 'index.html'), buildChangelogPage(pkg.version));
  writeFile(path.join(args.out, 'sitemap.xml'), buildSitemap(icons));
  writeFile(path.join(args.out, 'llms.txt'), buildLlmsTxt(pkg.version, icons.length));
  writeFile(path.join(args.out, 'llms-full.txt'), buildLlmsFullTxt(icons, pkg.version));
  writeFile(path.join(args.out, 'version.json'), JSON.stringify({ name: pkg.name, version: pkg.version }) + '\n');

  for (let i = 0; i < icons.length; i += 1) {
    const icon = icons[i];
    writeFile(
      path.join(args.out, 'icons', icon.slug, 'index.html'),
      buildIconPage(icon, i, icons, pkg.version)
    );
  }

  console.log(`Built Scholaricons docs in ${args.out} (${icons.length} icon pages + home + migration + changelog + sitemap + llms.txt)`);
}

main();
