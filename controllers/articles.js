const Article = require("../models/article");
const {
  BadRequestError,
  NotFoundError,
  ForbiddenError,
} = require("../utils/errors");

const getArticles = async (req, res, next) => {
  try {
    const articles = await Article.find({ owner: req.user._id });
    res.send(articles);
  } catch (err) {
    return next(err);
  }
};

const createArticle = async (req, res, next) => {
  try {
    const article = await Article.create({
      ...req.body,
      owner: req.user._id,
    });
    res.status(201).send(article);
  } catch (err) {
    if (err.name === "ValidationError") {
      return next(new BadRequestError("Invalid article data"));
    }
    return next(err);
  }
};

const deleteArticle = async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.articleId).select("+owner");
    if (!article) {
      return next(new NotFoundError("Article not found"));
    }
    if (article.owner.toString() !== req.user._id) {
      return next(new ForbiddenError("You can only delete your own articles"));
    }
    await article.deleteOne();
    return res.send({ message: "Article deleted" });
  } catch (err) {
    if (err.name === "CastError") {
      return next(new BadRequestError("Invalid article ID"));
    }
    return next(err);
  }
};

module.exports = {
  getArticles,
  createArticle,
  deleteArticle,
};
