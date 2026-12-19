const { readData } = require('../utils/json.helper');

const DEFAULT_TITLE = 'Prachanda Oli | Full Stack Engineer – Python, Odoo & PostgreSQL';
const DEFAULT_DESCRIPTION =
    'Prachanda Oli is a Full Stack Engineer in Lalitpur, Nepal. Python, PostgreSQL and Odoo developer building backend features, business applications and websites.';

// SEO values live here so the layout and the 404 page stay consistent.
const buildSeo = (profile, overrides = {}) => {
    const base = profile.siteUrl.replace(/\/$/, '');
    return {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        canonical: `${base}/`,
        image: `${base}/images/og-default.png`,
        imageAlt: `${profile.name} – ${profile.role}`,
        type: 'website',
        noindex: false,
        ...overrides
    };
};

const loadContent = () => {
    const profile = readData('profile.json');
    const projects = readData('projects.json') || [];
    return { profile, projects };
};

exports.buildSeo = buildSeo;
exports.loadContent = loadContent;

exports.getHome = (req, res) => {
    const { profile, projects } = loadContent();
    if (!profile) {
        return res.status(500).send('Content is temporarily unavailable.');
    }
    res.render('home', { profile, projects, seo: buildSeo(profile) });
};
