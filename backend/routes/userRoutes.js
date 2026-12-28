import express from "express";
import verifyUserToken from "../middleware/verifyUserToken.js";
import { getProfile, addAddress, deleteAddress,updateAddress,updateProfile } from "../controllers/userController.js";

const router = express.Router();

router.get("/profile", verifyUserToken, getProfile);
router.post("/address", verifyUserToken, addAddress);
router.delete("/address/:id", verifyUserToken, deleteAddress);
router.put("/address/:id", verifyUserToken, updateAddress);
router.put("/profile", verifyUserToken, updateProfile);

export default router;