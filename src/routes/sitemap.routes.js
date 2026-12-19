const fs = require('fs');
const express = require('express');
const router = express.Router();
const { readData, dataFilePath } = require('../utils/json.helper');

router.get('/sitemap.xml', (req, res) => {
    const profile = readData('profile.json');
    if (!profile) return res.sendStatus(500);

    const base = profile.siteUrl.replace(/\/$/, '');
    let lastmod = new Date();
    try {
        lastmod = fs.statSync(dataFilePath('profile.json')).mtime;
    } catch (_) { /* keep today as lastmod */ }

    const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '  <url>\n' +
        `    <loc>${base}/</loc>\n` +
        `    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>\n` +
        '    <changefreq>monthly</changefreq>\n' +
        '    <priority>1.0</priority>\n' +
        '  </url>\n' +
        '</urlset>\n';

    res.type('application/xml').send(xml);
});

module.exports = router;
