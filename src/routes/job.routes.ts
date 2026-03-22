import { Router } from 'express';
import {
  getJobsByCompany, getJobBySlug, getJobsForRecruiter,
  createJob, updateJob, deleteJob,
} from '../controllers/job.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

// ⚠️ /admin/all MUST be before /:jobSlug — Express matches routes top-to-bottom
router.get('/:companySlug/admin/all', protect, getJobsForRecruiter); // recruiter

router.get('/:companySlug',            getJobsByCompany);   // public
router.get('/:companySlug/:jobSlug',   getJobBySlug);       // public
router.post('/:companySlug',           protect, createJob); // recruiter
router.put('/:companySlug/:jobSlug',   protect, updateJob); // recruiter
router.delete('/:companySlug/:jobSlug',protect, deleteJob); // recruiter

export default router;