import { Router } from 'express';
import { body } from 'express-validator';
import {
  submitApplication,
  getApplications,
  getApplicationById,
  updateApplicationStatus,
  deleteApplication,
} from '../controllers/application.controller';
import { protect } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';

const router = Router();

// Public — candidate submits
router.post(
  '/:companySlug/:jobSlug',
  [
    body('fullName').trim().notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('phone').optional().trim(),
    body('coverLetter').optional().trim(),
  ],
  validateRequest,
  submitApplication
);

// Protected — recruiter only
router.get('/:companySlug',                          protect, getApplications);
router.get('/:companySlug/:applicationId',           protect, getApplicationById);
router.patch('/:companySlug/:applicationId/status',  protect, updateApplicationStatus);
router.delete('/:companySlug/:applicationId',        protect, deleteApplication);

export default router;