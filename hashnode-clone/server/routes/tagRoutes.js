const express = require('express');
const router = express.Router();
const { getAllTags, getPostsByTag } = require('../controllers/tagController');

router.get('/', getAllTags);
router.get('/:slug/posts', getPostsByTag);

module.exports = router;