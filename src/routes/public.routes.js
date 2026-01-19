const express = require('express');
const router = express.Router();
const publicController = require('../controllers/public.controller');

router.get('/', publicController.getHome);
router.get('/blog/:slug', publicController.getBlogPost);
// Add other individual page routes if we move to multi-page, 
// for now keeping it single-page-ish as per original but with MVC ready to split.
// e.g. router.get('/about', publicController.getAbout);

module.exports = router;
