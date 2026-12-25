import express from 'express';
const router = express.Router();
import { sendMoney, getTransactionHistory } from require('../controllers/transaction.controller.js');
import protect from '../middleware/protect.js';

router.post('/send', protect, sendMoney);
router.get('/history', protect, getTransactionHistory);

export default router;