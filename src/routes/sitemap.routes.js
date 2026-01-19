const express = require('express');
const router = express.Router();
const { readData } = require('../utils/json.helper');

router.get('/sitemap.xml', (req, res) => {
    const blogs = readData('blog.json');
    const baseUrl = 'https://prachandaoli.com.np'; // We should probably configure this or detect it, but hardcoding for now or using host header

    let xml = '<?xml version="1.0" encoding="UTF-8"?>';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

    // Static Pages
    xml += `
    <url>
        <loc>${baseUrl}/</loc>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>`;

    // Blog Posts
    blogs.forEach(blog => {
        xml += `
        <url>
            <loc>${baseUrl}/blog/${blog.slug}</loc>
            <item>${blog.title}</item> <!-- Not standard sitemap tag but helpful for debugging -->
            <lastmod>${blog.date}</lastmod> 
            <changefreq>monthly</changefreq>
            <priority>0.8</priority>
        </url>`;
    });

    xml += '</urlset>';

    res.header('Content-Type', 'application/xml');
    res.send(xml);
});

module.exports = router;
