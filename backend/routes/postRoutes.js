const express = require('express');
const postController = require('../controllers/postController');
const requireAuth = require('../middleware/requireAuth');
const validateRequest = require('../middleware/validateRequest');
const { createPostSchema, updatePostSchema } = require('../validation/postSchema');

const router = express.Router();

router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPost);

// Protected routes
router.use(requireAuth);

router.post('/', validateRequest(createPostSchema), postController.createPost);
router.patch('/:id', validateRequest(updatePostSchema), postController.updatePost);
router.delete('/:id', postController.deletePost);

module.exports = router;
