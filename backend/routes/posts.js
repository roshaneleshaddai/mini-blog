import { Router } from "express";
import { auth } from "../middleware/auth.js";
import {
  list, getOne, create, update, remove,
  validateCreateOrUpdate, validateIdParam, listValidators
} from "../controllers/postController.js";

const router = Router();

// Public reads with pagination/search
router.get("/", listValidators, list);
router.get("/:id", validateIdParam, getOne);

// Protected CRUD
router.post("/", auth, validateCreateOrUpdate, create);
router.put("/:id", auth, validateIdParam, validateCreateOrUpdate, update);
router.delete("/:id", auth, validateIdParam, remove);

export default router;
