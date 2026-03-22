import { Request, Response, NextFunction } from 'express';
import { Company } from '../models/Company.model';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);

// GET /api/companies/:slug — public (candidates), requires isPublished
export const getCompanyBySlug = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;
  const company = await Company.findOne({ slug, isPublished: true }).lean();
  if (!company) throw new AppError('Company not found or page not published', 404);
  res.json({ success: true, data: company });
});

// GET /api/companies/:slug/theme — public, brand only, NO isPublished check
// Used by job detail + apply pages so they work even before company is published
export const getCompanyTheme = asyncHandler(async (req: Request, res: Response) => {
  const company = await Company.findOne({ slug: req.params.slug })
    .select('name slug logoUrl brandTheme')
    .lean();
  if (!company) throw new AppError('Company not found', 404);
  res.json({ success: true, data: company });
});

// GET /api/companies/:slug/edit — protected (recruiter only)
export const getCompanyForEdit = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { slug } = req.params;
  const company = await Company.findOne({ slug, ownerId: req.user?._id });
  if (!company) throw new AppError('Company not found or unauthorized', 404);
  res.json({ success: true, data: company });
});

// GET /api/companies/:slug/preview — protected, skips isPublished check
export const previewCompany = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { slug } = req.params;
  const company = await Company.findOne({ slug, ownerId: req.user?._id }).lean();
  if (!company) throw new AppError('Company not found or unauthorized', 404);
  res.json({ success: true, data: company });
});

// PUT /api/companies/:slug — protected update
export const updateCompany = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { slug } = req.params;

  const company = await Company.findOne({ slug, ownerId: req.user?._id });
  if (!company) throw new AppError('Company not found or unauthorized', 404);

  const allowedFields = [
    'name', 'tagline', 'description', 'website', 'industry',
    'size', 'founded', 'headquarters', 'logoUrl', 'bannerUrl',
    'cultureVideoUrl', 'socialLinks', 'brandTheme', 'contentSections',
    'isPublished',
  ];

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (company as any)[field] = req.body[field];
    }
  }

  if (Array.isArray(company.contentSections)) {
    company.contentSections.sort((a, b) => a.order - b.order);
  }

  await company.save();
  res.json({ success: true, data: company });
});

// PATCH /api/companies/:slug/publish — toggle publish state
export const togglePublish = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { slug } = req.params;

  const company = await Company.findOne({ slug, ownerId: req.user?._id });
  if (!company) throw new AppError('Company not found or unauthorized', 404);

  company.isPublished = !company.isPublished;
  await company.save();

  res.json({
    success: true,
    data: { isPublished: company.isPublished },
    message: company.isPublished ? 'Page published!' : 'Page unpublished',
  });
});