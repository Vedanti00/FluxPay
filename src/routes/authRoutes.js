import express from "express";
const router = express.Router();
import protect from "../middleware/protect.js"

import registerUser from "../controllers/registerUser.controller.js";
import loginUser from "../controllers/loginUser.controller.js";
import setupMPin from "../controllers/setupMPin.controller.js";
import getUserProfile from "../controllers/getUserProfile.controller.js";


router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/set-mpin", protect, setupMPin);
router.post("/profile", protect, getUserProfile);

export default router;
