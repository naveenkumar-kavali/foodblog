const Post = require('../models/Post');


exports.createPost = async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content required' });
    }

    const image = req.file ? req.file.filename : null;

    const post = await Post.create({
      author: req.userId,
      title,
      content,
      tags: tags ? tags.split(',').map(t => t.trim()) : [],
      images: image ? [image] : [], // store as array
    });

    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};



exports.getPosts = async (req, res) => {
try {
const page = parseInt(req.query.page) || 1;
const limit = Math.min(parseInt(req.query.limit) || 10, 50);
const skip = (page - 1) * limit;
const query = {};
// show only logged-in user's posts if query param my=true
    if (req.query.my === 'true') query.author = req.userId;
if (req.query.q) query.$text = { $search: req.query.q };
if (req.query.tag) query.tags = req.query.tag;


const [posts, total] = await Promise.all([
Post.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('author', 'name avatarUrl'),
Post.countDocuments(query)
]);


res.json({ posts, total, page, pages: Math.ceil(total / limit) });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.getPost = async (req, res) => {
try {
const post = await Post.findById(req.params.id).populate('author', 'name avatarUrl');
if (!post) return res.status(404).json({ message: 'Post not found' });
res.json(post);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.deletePost = async (req, res) => {
try {
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Post not found' });
if (post.author.toString() !== req.userId) return res.status(403).json({ message: 'Not authorized' });
await post.remove();
res.json({ message: 'Post deleted' });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


// Update post route
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.userId) return res.status(403).json({ message: 'Not authorized' });

    const { title, content, tags } = req.body;

    post.title = title || post.title;
    post.content = content || post.content;
    post.tags = tags ? tags.split(',').map(t => t.trim()) : post.tags;

    if (req.file) {
      post.images = [req.file.filename]; // replace image if new uploaded
    }

    await post.save();
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
