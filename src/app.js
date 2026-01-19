const express = require('express');
const path = require('path');
const publicRoutes = require('./routes/public.routes');

const app = express();

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', publicRoutes);
app.use('/', require('./routes/sitemap.routes'));

// Robots.txt
app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send("User-agent: *\nAllow: /\nSitemap: https://prachandaoli.com.np/sitemap.xml");
});

// 404 Handler
app.use((req, res) => {
    // Basic 404 for now
    res.status(404).render('404', {
        profile: require('../data.json').profile, // Basic fallback data or load properly
        pageTitle: 'Page Not Found',
        metaDescription: 'Page Not Found'
    });
});

module.exports = app;
