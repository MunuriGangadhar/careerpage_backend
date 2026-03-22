import { Router } from 'express';
import {
  getCompanyBySlug, getCompanyForEdit,
  previewCompany, updateCompany, togglePublish,
} from '../controllers/company.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

router.get('/:slug',          getCompanyBySlug);               // public
router.get('/:slug/edit',     protect, getCompanyForEdit);     // recruiter
router.get('/:slug/preview',  protect, previewCompany);        // recruiter
router.put('/:slug',          protect, updateCompany);         // recruiter
router.patch('/:slug/publish',protect, togglePublish);         // recruiter

export default router;