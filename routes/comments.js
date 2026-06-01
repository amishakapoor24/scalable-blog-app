const express = require('express');
const router = express.Router();
const {
  updateComment,
  deleteComment,
  toggleCommentLike,
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/:id')
  .put(updateComment)
  .delete(deleteComment);

router.post('/:id/like', toggleCommentLike);

module.exports = router;
