const Post = require('../models/Post');
const Tag = require('../models/Tag');
const { generateSlug, generateTagSlug } = require('../utils/slugify');

const resolveTags = async (tagNames = []) => {
  const tagIds = [];
  for (const rawName of tagNames) {
    const cleanName = rawName.trim();
    if (!cleanName) continue;
    const slug = generateTagSlug(cleanName);
    let tag = await Tag.findOne({ slug });
    if (!tag) {
      tag = await Tag.create({ name: cleanName, slug });
    }
    tagIds.push(tag._id);
  }
  return tagIds;
};

const getPublicPosts = async (req, res) => {
  try {
    const { search, tag } = req.query;
    const filter = { status: 'published' };

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    if (tag) {
      const tagDoc = await Tag.findOne({ slug: tag.toLowerCase() });
      if (!tagDoc) return res.json([]);
      filter.tags = tagDoc._id;
    }

    const posts = await Post.find(filter)
      .populate('author', 'name avatarUrl bio')
      .populate('tags', 'name slug')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.user._id })
      .populate('tags', 'name slug')
      .sort({ updatedAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPostBySlug = async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug, status: 'published' })
      .populate('author', 'name avatarUrl bio')
      .populate('tags', 'name slug');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPost = async (req, res) => {
  try {
    const { title, content, excerpt, coverImage, status, tags } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const tagIds = await resolveTags(tags);
    const autoExcerpt = excerpt || content.replace(/[#*`>-]/g, '').slice(0, 150) + '...';

    const post = await Post.create({
      title,
      slug: generateSlug(title),
      content,
      excerpt: autoExcerpt,
      coverImage: coverImage || '',
      status: status === 'published' ? 'published' : 'draft',
      author: req.user._id,
      tags: tagIds
    });

    const populated = await post.populate([
      { path: 'author', select: 'name avatarUrl' },
      { path: 'tags', select: 'name slug' }
    ]);

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this post' });
    }

    const { title, content, excerpt, coverImage, status, tags } = req.body;
    if (title) post.title = title;
    if (content) post.content = content;
    if (excerpt !== undefined) post.excerpt = excerpt;
    if (coverImage !== undefined) post.coverImage = coverImage;
    if (status) post.status = status;
    if (tags) post.tags = await resolveTags(tags);

    const updated = await post.save();
    await updated.populate([
      { path: 'author', select: 'name avatarUrl' },
      { path: 'tags', select: 'name slug' }
    ]);

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPublicPosts,
  getMyPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost
};