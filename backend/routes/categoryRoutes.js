import express from "express";
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
import verifyAdminToken from "../middleware/verifyAdminToken.js";

const router = express.Router();

router.use(verifyAdminToken);

router.route("/").post(createCategory).get(getCategories);
router.route("/:id").put(updateCategory).delete(deleteCategory);

export default router;