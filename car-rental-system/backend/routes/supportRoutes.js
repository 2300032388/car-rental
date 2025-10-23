import express from 'express';
import { createSupport, getSupports } from '../controllers/supportController.js';

const router = express.Router();

router.post('/', createSupport);
router.get('/', getSupports);

export default router;
