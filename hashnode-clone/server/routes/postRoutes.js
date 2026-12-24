const express = require('express');
const router = express.Router();
const {
  getPublicPosts,
  getMyPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getPublicPosts);
router.get('/mine', protect, getMyPosts);
router.get('/:slug', getPostBySlug);
router.post('/', protect, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;