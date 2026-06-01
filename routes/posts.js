const express = require('express');
const router = express.Router();
const {
  createPost,
  getAllPosts,
  getPostBySlug,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
  getMyPosts,
  getBlogStats,
} = require('../controllers/postController');
const {
  addComment,
  getComments,
} = require('../controllers/commentController');
const { protect, adminOnly, authorOrAdmin } = require('../middleware/auth');

// Public routes
router.get('/', getAllPosts);
router.get('/slug/:slug', getPostBySlug);

// Protected routes
router.use(protect);

router.get('/stats', adminOnly, getBlogStats);
router.get('/my-posts', getMyPosts);
router.post('/', authorOrAdmin, createPost);

router.route('/:id')
  .get(getPostById)
  .put(updatePost)
  .delete(deletePost);

router.post('/:id/like', toggleLike);

// Comments on a post
router.route('/:postId/comments')
  .get(getComments)
  .post(addComment);

module.exports = router;
