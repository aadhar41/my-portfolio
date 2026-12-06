import { Router } from 'express';
import SkillGroup from '../models/SkillGroup.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const groups = await SkillGroup.find().sort({ order: 1, category: 1 }).lean();
    if (req.query.format === 'list') return res.json(groups);
    const map = Object.fromEntries(groups.map((g) => [g.category, g.items]));
    res.json(map);
  })
);

export default router;
