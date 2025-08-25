import { body, validationResult, query, param } from "express-validator";
import { PostModel } from "../models/post.js";

export const validateCreateOrUpdate = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("content").trim().notEmpty().withMessage("Content is required"),
];

export const validateIdParam = [param("id").notEmpty().withMessage("ID is required")];

export const listValidators = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("search").optional().isString().trim()
];

export const list = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  let items = PostModel.all();
  const { search, page = 1, limit = 10 } = req.query;

  if (search) {
    const s = search.toLowerCase();
    items = items.filter(p => p.title.toLowerCase().includes(s));
  }

  const start = (page - 1) * limit;
  const end = start + Number(limit);
  const paged = items.slice(start, end);
  res.json({
    total: items.length,
    page: Number(page),
    limit: Number(limit),
    data: paged
  });
};

export const getOne = (req, res) => {
  const post = PostModel.findById(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
};

export const create = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { title, content } = req.body;
  const post = PostModel.create({
    title,
    content,
    authorId: req.user.id,
    authorName: req.user.username
  });
  res.status(201).json(post);
};

export const update = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const updated = PostModel.update(req.params.id, req.user.id, {
    title: req.body.title,
    content: req.body.content
  });
  if (updated === null) return res.status(404).json({ error: "Post not found" });
  if (updated === "forbidden") return res.status(403).json({ error: "Not allowed to modify this post" });
  res.json(updated);
};

export const remove = (req, res) => {
  const removed = PostModel.remove(req.params.id, req.user.id);
  if (removed === null) return res.status(404).json({ error: "Post not found" });
  if (removed === "forbidden") return res.status(403).json({ error: "Not allowed to delete this post" });
  res.json({ ok: true });
};
