const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

let server;
let base;

test.before(async () => {
    await new Promise((resolve) => {
        server = app.listen(0, '127.0.0.1', resolve);
    });
    base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => new Promise((resolve) => server.close(resolve)));

const get = (path, opts = {}) => fetch(base + path, { redirect: 'manual', ...opts });

test('homepage renders all portfolio sections with one H1', async () => {
    const res = await get('/');
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, 'exactly one h1');
    for (const id of ['about', 'experience', 'projects', 'skills', 'education', 'contact']) {
        assert.match(html, new RegExp(`id="${id}"`), `section #${id} present`);
    }
    assert.match(html, /Full Stack Engineer/);
    assert.match(html, /DFW IT Partner/);
});

test('homepage has the core SEO tags', async () => {
    const html = await (await get('/')).text();
    assert.match(html, /<title>[^<]{20,70}<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]{80,170}"/);
    assert.match(html, /<link rel="canonical" href="https:\/\/prachandaoli\.com\.np\/"/);
    assert.match(html, /property="og:image" content="https:\/\/prachandaoli\.com\.np\/images\/og-default\.png"/);
    assert.match(html, /name="twitter:card" content="summary_large_image"/);
    assert.match(html, /name="robots" content="index, follow/);
});

test('JSON-LD is valid and describes the person', async () => {
    const html = await (await get('/')).text();
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(match, 'JSON-LD script present');
    const data = JSON.parse(match[1]);
    const person = data.find((d) => d['@type'] === 'Person');
    assert.equal(person.name, 'Prachanda Oli');
    assert.equal(person.jobTitle, 'Full Stack Engineer');
    assert.ok(person.sameAs.some((u) => u.includes('linkedin.com')));
});

test('removed content does not leak into the page', async () => {
    const html = await (await get('/')).text();
    assert.doesNotMatch(html, /PUBG|IELTS|yourhandle|\+977|Team Lead/i);
});

test('old blog URLs permanently redirect to the homepage', async () => {
    for (const path of ['/blog', '/blog/select-related-vs-prefetch-related']) {
        const res = await get(path);
        assert.equal(res.status, 301);
        assert.equal(res.headers.get('location'), '/');
    }
});

test('sitemap lists only the homepage', async () => {
    const res = await get('/sitemap.xml');
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /xml/);
    const xml = await res.text();
    assert.equal((xml.match(/<loc>/g) || []).length, 1);
    assert.doesNotMatch(xml, /\/blog\//);
});

test('robots.txt points to the sitemap', async () => {
    const txt = await (await get('/robots.txt')).text();
    assert.match(txt, /Sitemap: https:\/\/prachandaoli\.com\.np\/sitemap\.xml/);
});

test('unknown routes return a noindex 404 page', async () => {
    const res = await get('/does-not-exist');
    assert.equal(res.status, 404);
    const html = await res.text();
    assert.match(html, /noindex/);
    assert.match(html, /Page not found/);
});

test('static assets and security headers are served', async () => {
    for (const path of ['/css/style.css', '/js/main.js', '/favicon.svg', '/images/og-default.png',
        '/fonts/instrument-serif-latin-400-normal.woff2', '/fonts/inter-latin-wght-normal.woff2']) {
        assert.equal((await get(path)).status, 200, path);
    }
    const res = await get('/');
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-powered-by'), null);
});

test('fonts are self-hosted (no third-party font requests)', async () => {
    const html = await (await get('/')).text();
    assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.tailwindcss\.com/);
    const css = await (await get('/css/style.css')).text();
    assert.doesNotMatch(css, /googleapis|gstatic/);
});

test('hero heading keeps the full name readable as text', async () => {
    const html = await (await get('/')).text();
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    assert.equal(h1, 'Prachanda Oli');
});

test('About section uses the approved text and four-item grid', async () => {
    const html = await (await get('/')).text();
    assert.match(html, /I&#39;m a Full Stack Engineer at DFW IT Partner based in Lalitpur, Nepal\./);
    assert.match(html, /My development experience also includes FastAPI, \.NET, C#, JavaScript, XML and REST APIs\./);
    for (const label of ['Role', 'Company', 'Based in', 'Core technologies']) {
        assert.match(html, new RegExp(`<dt>${label}</dt>`), label);
    }
    assert.match(html, /<dd>Python, PostgreSQL, Odoo<\/dd>/);
});

test('experience matches the verified entries', async () => {
    const html = await (await get('/')).text();
    assert.match(html, /Develop and customize Odoo 19 modules\./);
    assert.match(html, /Learned PostgreSQL and query optimization techniques\./);
    assert.match(html, /Designed, built and deployed a Public Library Resource Management System using Odoo 13\./);
    assert.match(html, /Practiced SQL query writing and debugging\./);
    assert.match(html, /AMNIL Technologies Pvt\. Ltd\. <span class="faint">&middot; Internship<\/span>/);
    assert.match(html, /<h3 class="job-role">\.NET Developer<\/h3>/);
});

test('removed decorative features are gone', async () => {
    const html = await (await get('/')).text();
    assert.doesNotMatch(html, /class="marquee|id="progress"/);
});

test('canonical, Open Graph URL and sitemap use the real domain', async () => {
    const html = await (await get('/')).text();
    assert.match(html, /<link rel="canonical" href="https:\/\/prachandaoli\.com\.np\/">/);
    assert.match(html, /<meta property="og:url" content="https:\/\/prachandaoli\.com\.np\/">/);
    const sitemap = await (await get('/sitemap.xml')).text();
    assert.match(sitemap, /<loc>https:\/\/prachandaoli\.com\.np\/<\/loc>/);
});

test('JSON-LD sameAs points to the real GitHub and LinkedIn profiles', async () => {
    const html = await (await get('/')).text();
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1].replace(/\\u003c/g, '<'));
    const person = ld.find((x) => x['@type'] === 'Person');
    assert.deepEqual(person.sameAs, [
        'https://www.linkedin.com/in/prachanda-oli-dev',
        'https://github.com/prachanda980'
    ]);
});

test('favicon files referenced in the head exist', async () => {
    const html = await (await get('/')).text();
    for (const href of html.match(/<link rel="(?:icon|apple-touch-icon)" href="[^"]+"/g).map((l) => l.match(/href="([^"]+)"/)[1])) {
        assert.equal((await get(href)).status, 200, href);
    }
});

test('every in-page anchor has a matching id', async () => {
    const html = await (await get('/')).text();
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    const anchors = [...html.matchAll(/href="\/?#([^"]+)"/g)].map((m) => m[1]);
    assert.ok(anchors.length > 5);
    for (const a of anchors) assert.ok(ids.has(a), `missing #${a}`);
});

test('sitemap has no lastmod, since deploy file times are not real edit dates', async () => {
    const xml = await (await get('/sitemap.xml')).text();
    assert.doesNotMatch(xml, /<lastmod>/);
});
