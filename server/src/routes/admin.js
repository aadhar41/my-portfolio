import { Router } from 'express';
import Profile from '../models/Profile.js';
import SkillGroup from '../models/SkillGroup.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();
router.use(requireAuth);

function pick(obj, keys) {
  const out = {};
  for (const k of keys) {
    if (obj[k] !== undefined) out[k] = obj[k];
  }
  return out;
}

const PROFILE_FIELDS = [
  'name',
  'role',
  'statusText',
  'tagline',
  'location',
  'about',
  'email',
  'github',
  'linkedin',
  'resumeUrl',
  'contactHeading',
  'contactSubtext',
  'terminalStack',
  'metrics',
];

const SKILL_FIELDS = ['category', 'items', 'order'];

const EXPERIENCE_FIELDS = [
  'role',
  'company',
  'location',
  'startDate',
  'endDate',
  'summary',
  'achievements',
  'order',
];

const PROJECT_FIELDS = [
  'title',
  'slug',
  'category',
  'company',
  'period',
  'summary',
  'description',
  'technologies',
  'liveUrl',
  'sourceUrl',
  'imageUrl',
  'featured',
  'order',
];

// --- PROFILE (Singleton) ---
router.put(
  '/profile',
  asyncHandler(async (req, res) => {
    const data = pick(req.body, PROFILE_FIELDS);
    const updated = await Profile.findOneAndUpdate(
      { singletonKey: 'main' },
      { $set: data },
      { returnDocument: 'after', upsert: true, runValidators: true }
    ).lean();
    res.json(updated);
  })
);

// --- SKILL GROUPS ---
router.post(
  '/skills',
  asyncHandler(async (req, res) => {
    const created = await SkillGroup.create(pick(req.body, SKILL_FIELDS));
    res.status(201).json(created);
  })
);

router.put(
  '/skills/:id',
  asyncHandler(async (req, res) => {
    const updated = await SkillGroup.findByIdAndUpdate(
      req.params.id,
      { $set: pick(req.body, SKILL_FIELDS) },
      { returnDocument: 'after', runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ message: 'Skill group not found' });
    res.json(updated);
  })
);

router.delete(
  '/skills/:id',
  asyncHandler(async (req, res) => {
    const deleted = await SkillGroup.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ message: 'Skill group not found' });
    res.status(204).end();
  })
);

// --- EXPERIENCE ---
router.post(
  '/experience',
  asyncHandler(async (req, res) => {
    const data = pick(req.body, EXPERIENCE_FIELDS);
    if (!data.endDate) data.endDate = null;
    const created = await Experience.create(data);
    res.status(201).json(created);
  })
);

router.put(
  '/experience/:id',
  asyncHandler(async (req, res) => {
    const data = pick(req.body, EXPERIENCE_FIELDS);
    if (data.endDate === '') data.endDate = null;
    const updated = await Experience.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      { returnDocument: 'after', runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ message: 'Experience not found' });
    res.json(updated);
  })
);

router.delete(
  '/experience/:id',
  asyncHandler(async (req, res) => {
    const deleted = await Experience.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ message: 'Experience not found' });
    res.status(204).end();
  })
);

// --- PROJECTS ---
router.post(
  '/projects',
  asyncHandler(async (req, res) => {
    const data = pick(req.body, PROJECT_FIELDS);
    ['liveUrl', 'sourceUrl', 'imageUrl'].forEach((k) => {
      if (data[k] === '') delete data[k];
    });
    const created = await Project.create(data);
    res.status(201).json(created);
  })
);

router.put(
  '/projects/:id',
  asyncHandler(async (req, res) => {
    const data = pick(req.body, PROJECT_FIELDS);
    const unset = {};
    ['liveUrl', 'sourceUrl', 'imageUrl'].forEach((k) => {
      if (data[k] === '') {
        delete data[k];
        unset[k] = 1;
      }
    });
    const update = Object.keys(unset).length ? { $set: data, $unset: unset } : { $set: data };
    const updated = await Project.findByIdAndUpdate(req.params.id, update, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();
    if (!updated) return res.status(404).json({ message: 'Project not found' });
    res.json(updated);
  })
);

router.delete(
  '/projects/:id',
  asyncHandler(async (req, res) => {
    const deleted = await Project.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ message: 'Project not found' });
    res.status(204).end();
  })
);

export default router;
