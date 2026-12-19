const express = require('express');
const path = require('path');
const publicRoutes = require('./routes/public.routes');
const sitemapRoutes = require('./routes/sitemap.routes');
const { loadContent, buildSeo } = require('./controllers/public.controller');
const { readData } = require('./utils/json.helper');

const app = express();

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Plain headers are enough here; no helmet dependency needed.
app.use((req, res, next) => {
    res.set({
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
    });
    next();
});

// Assets are not fingerprinted, so keep the cache lifetime moderate.
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));

app.use('/', publicRoutes);
app.use('/', sitemapRoutes);

app.get('/robots.txt', (req, res) => {
    const profile = readData('profile.json');
    const base = profile ? profile.siteUrl.replace(/\/$/, '') : '';
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
});

app.use((req, res) => {
    const { profile } = loadContent();
    res.status(404).render('404', {
        profile,
        seo: buildSeo(profile, {
            title: `Page not found | ${profile.name}`,
            description: 'The page you are looking for does not exist.',
            noindex: true
        })
    });
});

module.exports = app;
