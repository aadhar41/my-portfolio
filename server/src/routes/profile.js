import { Router } from 'express';
import Profile from '../models/Profile.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const doc = await Profile.findOne({ singletonKey: 'main' }).lean();
    if (!doc) return res.status(404).json({ message: 'Profile not found' });
    res.json(doc);
  })
);

export default router;
