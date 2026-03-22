import { Request, Response, NextFunction } from 'express';
import { Job } from '../models/Job.model';
import { Company } from '../models/Company.model';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';
import slugify from 'slugify';

const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);

// GET /api/jobs/:companySlug — public, with filtering + pagination
export const getJobsByCompany = asyncHandler(async (req: Request, res: Response) => {
  const { companySlug } = req.params;
  const {
    search, location, workPolicy, employmentType,
    experienceLevel, jobType, department,
    page = '1', limit = '20',
  } = req.query;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filter: any = { companySlug, isActive: true };

  if (search)          filter.$text           = { $search: search as string };
  if (location)        filter.location        = { $regex: location as string, $options: 'i' };
  if (workPolicy)      filter.workPolicy      = workPolicy;
  if (employmentType)  filter.employmentType  = employmentType;
  if (experienceLevel) filter.experienceLevel = experienceLevel;
  if (jobType)         filter.jobType         = jobType;
  if (department)      filter.department      = { $regex: department as string, $options: 'i' };

  const pageNum  = Math.max(1, parseInt(page as string, 10));
  const limitNum = Math.min(50, Math.max(1, parseInt(limit as string, 10)));
  const skip     = (pageNum - 1) * limitNum;

  const [jobs, total, locations, departments] = await Promise.all([
    Job.find(filter).sort({ postedAt: -1 }).skip(skip).limit(limitNum).lean(),
    Job.countDocuments(filter),
    Job.distinct('location',   { companySlug, isActive: true }),
    Job.distinct('department', { companySlug, isActive: true }),
  ]);

  res.json({
    success: true,
    data: jobs,
    pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    filterOptions: {
      locations:       (locations   as string[]).filter(Boolean).sort(),
      departments:     (departments as string[]).filter(Boolean).sort(),
      workPolicies:    ['Remote', 'Hybrid', 'On-site'],
      employmentTypes: ['Full time', 'Part time', 'Contract'],
      experienceLevels:['Junior', 'Mid-level', 'Senior'],
      jobTypes:        ['Permanent', 'Temporary', 'Internship'],
    },
  });
});

// GET /api/jobs/:companySlug/:jobSlug — single job (public)
export const getJobBySlug = asyncHandler(async (req: Request, res: Response) => {
  const { companySlug, jobSlug } = req.params;
  const job = await Job.findOne({ companySlug, slug: jobSlug, isActive: true }).lean();
  if (!job) throw new AppError('Job not found', 404);
  res.json({ success: true, data: job });
});

// GET /api/jobs/:companySlug/admin/all — recruiter dashboard (protected)
export const getJobsForRecruiter = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { companySlug } = req.params;
  const company = await Company.findOne({ slug: companySlug, ownerId: req.user?._id });
  if (!company) throw new AppError('Unauthorized', 403);

  const jobs = await Job.find({ companySlug }).sort({ postedAt: -1 }).lean();
  res.json({ success: true, data: jobs });
});

// POST /api/jobs/:companySlug — create job (protected)
export const createJob = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { companySlug } = req.params;

  const company = await Company.findOne({ slug: companySlug, ownerId: req.user?._id });
  if (!company) throw new AppError('Company not found or unauthorized', 404);

  const baseSlug = slugify(`${req.body.title}-${req.body.location}`, { lower: true, strict: true });
  let slug = baseSlug;
  let counter = 1;
  while (await Job.findOne({ companySlug, slug })) {
    slug = `${baseSlug}-${counter++}`;
  }

  const job = await Job.create({
    ...req.body,
    companyId: company._id,
    companySlug,
    slug,
    postedAt: new Date(),
  });

  res.status(201).json({ success: true, data: job });
});

// PUT /api/jobs/:companySlug/:jobSlug — update job (protected)
export const updateJob = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { companySlug, jobSlug } = req.params;

  const company = await Company.findOne({ slug: companySlug, ownerId: req.user?._id });
  if (!company) throw new AppError('Unauthorized', 403);

  // Prevent overwriting protected fields
  delete req.body.companySlug;
  delete req.body.companyId;
  delete req.body.slug;

  const job = await Job.findOneAndUpdate(
    { companySlug, slug: jobSlug },
    { $set: req.body },
    { new: true, runValidators: true }
  );
  if (!job) throw new AppError('Job not found', 404);
  res.json({ success: true, data: job });
});

// DELETE /api/jobs/:companySlug/:jobSlug — soft delete (protected)
export const deleteJob = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { companySlug, jobSlug } = req.params;

  const company = await Company.findOne({ slug: companySlug, ownerId: req.user?._id });
  if (!company) throw new AppError('Unauthorized', 403);

  const job = await Job.findOneAndUpdate(
    { companySlug, slug: jobSlug },
    { isActive: false },
    { new: true }
  );
  if (!job) throw new AppError('Job not found', 404);
  res.json({ success: true, message: 'Job removed successfully' });
});