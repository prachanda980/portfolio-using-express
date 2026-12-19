const express = require('express');
const router = express.Router();
const { readData } = require('../utils/json.helper');

router.get('/sitemap.xml', (req, res) => {
    const profile = readData('profile.json');
    if (!profile) return res.sendStatus(500);

    const base = profile.siteUrl.replace(/\/$/, '');
    // No <lastmod>: file mtimes on Vercel are not real edit dates.
    const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '  <url>\n' +
        `    <loc>${base}/</loc>\n` +
        '    <changefreq>monthly</changefreq>\n' +
        '    <priority>1.0</priority>\n' +
        '  </url>\n' +
        '</urlset>\n';

    res.type('application/xml').send(xml);
});

module.exports = router;
