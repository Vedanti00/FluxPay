import express from 'express'
const router = express.Router();
import { addMoney, payBill } from require('../controllers/walletController');
import protect from "../middleware/protect"

router.post('/add-money', protect, addMoney);
router.post('/pay-bill', protect, payBill);

export default router