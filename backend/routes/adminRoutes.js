import express from "express";
import {adminLogin} from "../controllers/adminController.js";
import verifyadminToken from "../middleware/verifyAdminToken.js";

const router = express.Router();
router.post("/login", adminLogin);
router.get("/check", verifyadminToken, (req, res) => {
    res.json({ message: "Hi Admin" });
});

export default router;