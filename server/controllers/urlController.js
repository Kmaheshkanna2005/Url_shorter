const Url = require('../models/Url');
const { nanoid } = require('nanoid');

// Validate URL format
const isValidUrl = (url) => {
  try {
    const urlPattern = new URL(url);
    return urlPattern.protocol === 'http:' || urlPattern.protocol === 'https:';
  } catch (error) {
    return false;
  }
};

// Create short URL
exports.createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    // Validate URL is provided
    if (!originalUrl) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL format
    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Check if URL already exists
    let url = await Url.findOne({ originalUrl });
    
    if (url) {
      return res.json(url);
    }

    // Create new short URL
    url = await Url.create({ originalUrl });
    
    res.status(201).json(url);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get all URLs
exports.getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.json(urls);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Redirect to original URL
exports.redirectUrl = async (req, res) => {
  try {
    const { shortId } = req.params;
    
    const url = await Url.findOne({ shortId });
    
    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    // Increment click count
    url.clicks++;
    await url.save();

    // Redirect to original URL
    res.redirect(url.originalUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};
