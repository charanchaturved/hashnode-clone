const Tag = require('../models/Tag');
const Post = require('../models/Post');

const getAllTags = async (req, res) => {
  try {
    const tags = await Tag.find().sort({ name: 1 });
    const tagsWithCount = await Promise.all(
      tags.map(async (tag) => {
        const count = await Post.countDocuments({ tags: tag._id, status: 'published' });
        return { _id: tag._id, name: tag.name, slug: tag.slug, postCount: count };
      })
    );
    res.json(tagsWithCount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPostsByTag = async (req, res) => {
  try {
    const tag = await Tag.findOne({ slug: req.params.slug.toLowerCase() });
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found' });
    }

    const posts = await Post.find({ tags: tag._id, status: 'published' })
      .populate('author', 'name avatarUrl bio')
      .populate('tags', 'name slug')
      .sort({ createdAt: -1 });

    res.json({ tag, posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllTags, getPostsByTag };