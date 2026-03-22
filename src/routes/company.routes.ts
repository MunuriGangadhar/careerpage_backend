import { Router } from 'express';
import {
  getCompanyBySlug,
  getCompanyTheme,
  getCompanyForEdit,
  previewCompany,
  updateCompany,
  togglePublish,
} from '../controllers/company.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

// ── Public ────────────────────────────────────────────────────────────────────
// IMPORTANT: /:slug/theme must be BEFORE /:slug or Express matches /:slug first
router.get('/:slug/theme', getCompanyTheme);
router.get('/:slug',       getCompanyBySlug);

// ── Protected — recruiter only ────────────────────────────────────────────────
router.get('/:slug/edit',       protect, getCompanyForEdit);
router.get('/:slug/preview',    protect, previewCompany);
router.put('/:slug',            protect, updateCompany);
router.patch('/:slug/publish',  protect, togglePublish);

export default router;