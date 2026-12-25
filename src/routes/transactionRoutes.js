import express from 'express';
const router = express.Router();
import Transaction from "../controllers/transaction.controller.js";
import protect from '../middleware/protect.js';

router.post('/send', protect, Transaction.sendMoney);
router.get('/history', protect, Transaction.getTransactionHistory);

export default router;