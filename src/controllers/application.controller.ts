import { Request, Response, NextFunction } from 'express';
import { Application } from '../models/Application.model';
import { Job } from '../models/Job.model';
import { Company } from '../models/Company.model';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);

// POST /api/applications/:companySlug/:jobSlug  — public, candidate submits
export const submitApplication = asyncHandler(async (req: Request, res: Response) => {
  const { companySlug, jobSlug } = req.params;

  const job = await Job.findOne({ companySlug, slug: jobSlug, isActive: true });
  if (!job) throw new AppError('Job not found or no longer accepting applications', 404);

  const company = await Company.findOne({ slug: companySlug, isPublished: true });
  if (!company) throw new AppError('Company not found', 404);

  const existing = await Application.findOne({ jobSlug, email: req.body.email?.toLowerCase() });
  if (existing) throw new AppError('You have already applied for this position', 409);

  const application = await Application.create({
    jobId:       job._id,
    jobSlug:     job.slug,
    jobTitle:    job.title,
    companyId:   company._id,
    companySlug: company.slug,
    fullName:          req.body.fullName,
    email:             req.body.email?.toLowerCase().trim(),
    phone:             req.body.phone           || '',
    location:          req.body.location        || '',
    linkedinUrl:       req.body.linkedinUrl     || '',
    portfolioUrl:      req.body.portfolioUrl    || '',
    resumeUrl:         req.body.resumeUrl       || '',
    coverLetter:       req.body.coverLetter     || '',
    yearsOfExperience: req.body.yearsOfExperience || '',
    noticePeriod:      req.body.noticePeriod    || '',
    expectedSalary:    req.body.expectedSalary  || '',
    currentCompany:    req.body.currentCompany  || '',
    currentRole:       req.body.currentRole     || '',
    status: 'new',
  });

  res.status(201).json({
    success: true,
    message: 'Application submitted successfully! The team will be in touch.',
    data: { id: application._id },
  });
});

// GET /api/applications/:companySlug — protected, list with filters + summary
export const getApplications = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { companySlug } = req.params;

  const company = await Company.findOne({ slug: companySlug, ownerId: req.user?._id });
  if (!company) throw new AppError('Unauthorized', 403);

  const { status, jobSlug, search, page = '1', limit = '20' } = req.query;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filter: any = { companySlug };
  if (status)  filter.status  = status;
  if (jobSlug) filter.jobSlug = jobSlug;
  if (search) {
    const regex = { $regex: String(search), $options: 'i' };
    filter.$or  = [{ fullName: regex }, { email: regex }, { jobTitle: regex }];
  }

  const pageNum  = Math.max(1, parseInt(String(page), 10));
  const limitNum = Math.min(50, Math.max(1, parseInt(String(limit), 10)));
  const skip     = (pageNum - 1) * limitNum;

  const [applications, total, statusCounts] = await Promise.all([
    Application.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
    Application.countDocuments(filter),
    Application.aggregate([
      { $match: { companySlug } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
  ]);

  const summary = {
    total:       await Application.countDocuments({ companySlug }),
    new:         0,
    reviewing:   0,
    shortlisted: 0,
    interviewed: 0,
    offered:     0,
    rejected:    0,
  };
  statusCounts.forEach((s) => {
    if (s._id in summary) (summary as Record<string, number>)[s._id] = s.count;
  });

  res.json({
    success: true,
    data: applications,
    pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    summary,
  });
});

// GET /api/applications/:companySlug/:applicationId — protected, single detail
export const getApplicationById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { companySlug, applicationId } = req.params;

  const company = await Company.findOne({ slug: companySlug, ownerId: req.user?._id });
  if (!company) throw new AppError('Unauthorized', 403);

  const application = await Application.findOne({ _id: applicationId, companySlug });
  if (!application) throw new AppError('Application not found', 404);

  res.json({ success: true, data: application });
});

// PATCH /api/applications/:companySlug/:applicationId/status — protected, update status + notes
export const updateApplicationStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { companySlug, applicationId } = req.params;

  const company = await Company.findOne({ slug: companySlug, ownerId: req.user?._id });
  if (!company) throw new AppError('Unauthorized', 403);

  const validStatuses = ['new', 'reviewing', 'shortlisted', 'interviewed', 'offered', 'rejected'];
  if (req.body.status && !validStatuses.includes(req.body.status)) {
    throw new AppError('Invalid status value', 400);
  }

  const application = await Application.findOneAndUpdate(
    { _id: applicationId, companySlug },
    {
      ...(req.body.status !== undefined           && { status:         req.body.status }),
      ...(req.body.recruiterNotes !== undefined   && { recruiterNotes: req.body.recruiterNotes }),
    },
    { new: true }
  );

  if (!application) throw new AppError('Application not found', 404);
  res.json({ success: true, data: application });
});

// DELETE /api/applications/:companySlug/:applicationId — protected, hard delete
export const deleteApplication = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { companySlug, applicationId } = req.params;

  const company = await Company.findOne({ slug: companySlug, ownerId: req.user?._id });
  if (!company) throw new AppError('Unauthorized', 403);

  const application = await Application.findOneAndDelete({ _id: applicationId, companySlug });
  if (!application) throw new AppError('Application not found', 404);

  res.json({ success: true, message: 'Application deleted' });
});