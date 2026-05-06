const Post = require('../models/Post');
const AppError = require('../utils/AppError');

exports.createPost = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    
    const newPost = await Post.create({
      title,
      description,
      author: req.user._id
    });

    res.status(201).json({
      status: 'success',
      data: {
        post: newPost
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getAllPosts = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    console.log(`[API] Fetching Posts - Page: ${page}, Limit: ${limit}, Skip: ${skip}`);

    const posts = await Post.find()
      .populate('author', 'name email')
      .sort('-createdAt')
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments();
    const totalPages = Math.ceil(total / limit);

    console.log(`[API] Found ${posts.length} posts. Total: ${total}, Pages: ${totalPages}`);

    res.status(200).json({
      status: 'success',
      results: posts.length,
      total,
      page,
      pages: totalPages,
      data: {
        posts
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name email');
    
    if (!post) {
      return next(new AppError('No post found with that ID', 404));
    }

    res.status(200).json({
      status: 'success',
      data: {
        post
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return next(new AppError('No post found with that ID', 404));
    }

    // Check if user is author
    if (post.author.toString() !== req.user._id.toString()) {
      return next(new AppError('You are not authorized to update this post', 403));
    }

    const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('author', 'name email');

    res.status(200).json({
      status: 'success',
      data: {
        post: updatedPost
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return next(new AppError('No post found with that ID', 404));
    }

    // Check if user is author
    if (post.author.toString() !== req.user._id.toString()) {
      return next(new AppError('You are not authorized to delete this post', 403));
    }

    await Post.findByIdAndDelete(req.params.id);

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (err) {
    next(err);
  }
};
