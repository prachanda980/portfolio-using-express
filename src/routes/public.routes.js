const express = require('express');
const router = express.Router();
const publicController = require('../controllers/public.controller');

router.get('/', publicController.getHome);

// The blog was removed; keep old indexed URLs working.
router.get(['/blog', '/blog/*'], (req, res) => res.redirect(301, '/'));

module.exports = router;
