const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createPost, getPosts, getPost, deletePost,updatePost } = require('../controllers/postController');
const multer = require('multer');
const upload = require('../middleware/upload');



router.get('/',auth, getPosts);
router.get('/:id', getPost);
// ✅ route for creating a post (with optional image)
router.post('/', auth, upload.single('image'), createPost);
router.delete('/:id', auth, deletePost);
router.put('/:id', auth, upload.single('image'), updatePost);

module.exports = router;