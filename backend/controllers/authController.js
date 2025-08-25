import { body, validationResult } from "express-validator";
import jwt from "jsonwebtoken";
import { UserModel } from "../models/user.js";

export const validateRegister = [
  body("username").trim().notEmpty().withMessage("Username is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

export const validateLogin = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required")
];

export const register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { username, email, password } = req.body;
  if (UserModel.findByEmail(email)) {
    return res.status(409).json({ error: "Email already registered" });
  }
  const user = await UserModel.create({ username, email, password });
  res.status(201).json({ user });
};

export const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;
  const user = UserModel.findByEmail(email);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await UserModel.verifyPassword(user, password);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || "supersecretjwt", { expiresIn: "7d" });
  res.json({ token, user: UserModel.toPublic(user) });
};
