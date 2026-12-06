import { Router } from 'express';
import Project from '../models/Project.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const filter = req.query.featured === 'true' ? { featured: true } : {};
    const items = await Project.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    res.json(items);
  })
);

router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const item = await Project.findOne({ slug: req.params.slug.toLowerCase() }).lean();
    if (!item) return res.status(404).json({ message: 'Project not found' });
    res.json(item);
  })
);

export default router;
