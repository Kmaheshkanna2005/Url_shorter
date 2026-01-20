const express = require('express');
const router = express.Router();
const { createShortUrl, getAllUrls, redirectUrl } = require('../controllers/urlController');

// POST /api/url - Create short URL
router.post('/', createShortUrl);

// GET /api/url - Get all URLs
router.get('/', getAllUrls);

// GET /api/url/:shortId - Redirect to original URL
router.get('/:shortId', redirectUrl);

module.exports = router;
