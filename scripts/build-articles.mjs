// 由 Google 試算表產生每篇文章的獨立網頁（articles/）與網站地圖（sitemap.xml）
// 執行：node scripts/build-articles.mjs（GitHub 每天自動執行，見 .github/workflows/build-articles.yml）
// 讀取、安全過濾與文章代號都直接沿用 js/data.js，避免兩邊規則不一致
import { readFileSync, writeFileSync, readdirSync, mkdirSync, unlinkSync } from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('../', import.meta.url);
const OUT = new URL('articles/', ROOT);
const PAGES = ['index.html', 'philosophy.html', 'weight-loss.html', 'articles.html', 'doctors.html', 'contact.html', 'booking.html'];

const ctx = vm.createContext({ window: {}, document: { addEventListener() {} }, fetch, AbortController, setTimeout, clearTimeout, console, URL });
vm.runInContext(readFileSync(new URL('js/data.js', ROOT), 'utf8'), ctx);
await vm.runInContext('syncAllFromGoogleSheets()', ctx);
const { status, articles, siteUrl, sanitize, decode, tagsHtml } = vm.runInContext(
  '({ status: ARTICLES_STATUS, articles: ARTICLES_DATA, siteUrl: SITE_URL, sanitize: sanitizeText, decode: decodeSanitizedText, tagsHtml: buildArticleTagsHtml })', ctx);

// 讀取失敗時不動任何檔案，保留原有網頁
if (status !== 'ready') {
  console.error('無法讀取試算表文章，保留原有網頁。');
  process.exit(1);
}

const absolute = path => new URL(path, siteUrl).href;
const isoDate = id => (id.match(/^\d{4}-\d{2}-\d{2}/) || [''])[0];

// 更多文章：相同標籤（主題、科別）越多越優先，相同時較新的在前；不足三篇用其他最新文章補滿（articles 已由新到舊排列）
function relatedArticles(art) {
  const shared = a => a.topics.filter(t => art.topics.includes(t)).length + a.departments.filter(t => art.departments.includes(t)).length;
  return articles.filter(a => a.id !== art.id).sort((a, b) => shared(b) - shared(a)).slice(0, 3);
}

function buildPage(art) {
  const title = decode(art.title);
  const description = decode(art.summary).replace(/\s+/g, ' ').trim().slice(0, 150);
  const pageUrl = absolute(`articles/${art.id}.html`);
  const image = art.img ? absolute(art.img) : '';
  const date = isoDate(art.id);
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    ...(date && { datePublished: date }),
    ...(image && { image }),
    mainEntityOfPage: pageUrl,
    publisher: { '@type': 'Organization', name: '安成中醫診所' }
  }).replace(/</g, '\\u003c');

  // art 的文字欄位已經過 sanitizeText，可直接放進 HTML
  const paragraphs = art.content.split(/\n\s*\n/).filter(p => p.trim())
    .map(p => `<p class="whitespace-pre-line">${p.trim()}</p>`).join('\n          ');
  const more = relatedArticles(art).map(a => `
        <a href="articles/${a.id}.html" class="bg-white rounded-2xl border border-brand-sand p-5 card-hover block">
          <div class="text-xs text-brand-muted mb-2">${[...a.topics, ...a.departments, ...(a.rawDate ? [a.date] : [])].join('・')}</div>
          <div class="font-serif text-base font-bold text-brand-ink">${a.title}</div>
        </a>`).join('');

  return `<!DOCTYPE html>
<!-- 本檔由 scripts/build-articles.mjs 自動產生，請勿手動修改；文章請在 Google 試算表編輯 -->
<html lang="zh-Hant-TW">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <base href="../" />
  <title>${art.title}｜安成中醫診所</title>
  <meta name="description" content="${sanitize(description)}" />
  <link rel="canonical" href="${sanitize(pageUrl)}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="安成中醫診所" />
  <meta property="og:locale" content="zh_TW" />
  <meta property="og:title" content="${art.title}" />
  <meta property="og:description" content="${sanitize(description)}" />
  <meta property="og:url" content="${sanitize(pageUrl)}" />${image ? `
  <meta property="og:image" content="${sanitize(image)}" />
  <meta name="twitter:card" content="summary_large_image" />` : ''}
  <script type="application/ld+json">${jsonLd}</script>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="js/data.js"></script>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700&family=Noto+Serif+TC:wght@500;700&display=swap" rel="stylesheet">
  <style>
    body { background-color: #FAF7F2; color: #2E2925; }
    .card-hover { transition: transform 0.25s ease, box-shadow 0.25s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 28px -8px rgba(122, 92, 67, 0.14); }
  </style>
</head>
<body class="font-sans antialiased">

  <header id="site-header" class="sticky top-0 z-40 bg-brand-bg/95 backdrop-blur border-b border-brand-sand"></header>

  <main class="max-w-3xl mx-auto px-4 sm:px-6 pt-14 pb-10 sm:py-14">
    <a href="articles.html" class="text-sm text-brand-wood hover:underline">← 中醫衛教專欄</a>

    <article class="mt-5 bg-white rounded-2xl border border-brand-sand p-6 sm:p-10">
      <div class="flex items-center gap-3 text-xs">
        <div class="flex flex-wrap gap-1.5">${tagsHtml(art, 'px-3 py-1')}</div>${art.rawDate ? `
        <span class="shrink-0 text-brand-muted">${art.date}</span>` : ''}
        <button type="button" onclick="shareLink(document.querySelector('h1').textContent, window.location.origin + window.location.pathname, this)" class="ml-auto shrink-0 px-3 py-1 rounded-full bg-white border border-brand-sand text-xs font-medium text-brand-wood hover:bg-brand-sand/60 transition">分享</button>
      </div>
      <h1 class="font-serif text-2xl sm:text-3xl font-bold text-brand-ink leading-snug mt-4">${art.title}</h1>${art.img ? `
      <img src="${art.img}" alt="${art.title}" onerror="this.style.display='none'" class="w-full aspect-video object-cover rounded-xl mt-6" />` : ''}
      <div class="text-brand-ink/90 text-base leading-loose space-y-5 mt-6">
          ${paragraphs}
      </div>
    </article>

    <div class="mt-8 text-center">
      <a href="booking.html" class="inline-block px-8 py-3 rounded-full bg-brand-wood text-white font-medium hover:bg-brand-woodLight transition shadow-sm">預約方式</a>
    </div>
${more ? `
    <section class="mt-12">
      <h2 class="font-serif text-xl font-bold text-brand-ink mb-5">更多文章</h2>
      <div class="grid sm:grid-cols-3 gap-4">${more}
      </div>
    </section>
` : ''}  </main>

  <footer id="site-footer"></footer>

  <script>
    renderLayout('articles');
  </script>
</body>
</html>
`;
}

mkdirSync(OUT, { recursive: true });
const files = new Map(articles.map(a => [`${a.id}.html`, buildPage(a)]));
files.set('pages.js', `// 本檔由 scripts/build-articles.mjs 自動產生：已有獨立網頁的文章代號\nwindow.ARTICLE_PAGES = ${JSON.stringify(articles.map(a => a.id))};\n`);

for (const name of readdirSync(OUT)) {
  if (name.endsWith('.html') && !files.has(name)) unlinkSync(new URL(name, OUT)); // 試算表已移除的文章
}
for (const [name, body] of files) writeFileSync(new URL(name, OUT), body);

const urls = [
  ...PAGES.map(p => ({ loc: absolute(p === 'index.html' ? '' : p) })),
  ...articles.map(a => ({ loc: absolute(`articles/${a.id}.html`), lastmod: isoDate(a.id) }))
];
writeFileSync(new URL('sitemap.xml', ROOT), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
console.log(`已產生 ${articles.length} 篇文章網頁。`);
