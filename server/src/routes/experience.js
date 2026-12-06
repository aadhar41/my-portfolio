import { Router } from 'express';
import Experience from '../models/Experience.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const items = await Experience.find().sort({ order: 1, startDate: -1 }).lean();
    res.json(items);
  })
);

export default router;
