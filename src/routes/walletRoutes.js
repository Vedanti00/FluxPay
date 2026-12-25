import express from "express";
const router = express.Router();
import Wallet from "../controllers/wallet.controller.js";
import protect from "../middleware/protect.js";

router.post("/add-money", protect, Wallet.addMoney);
router.post("/pay-bill", protect, Wallet.payBill);

export default router;
