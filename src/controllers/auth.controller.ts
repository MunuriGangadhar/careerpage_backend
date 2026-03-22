import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import slugify from 'slugify';
import mongoose from 'mongoose';
import { User } from '../models/User.model';
import { Company } from '../models/Company.model';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);

// const signToken = (id: string): string =>
//   jwt.sign({ id }, process.env.JWT_SECRET as string, {
//     expiresIn: process.env.JWT_EXPIRES_IN || '7d',
//   });
const signToken = (id: string): string => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN;

  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  return jwt.sign(
    { id },
    secret,
    {
      expiresIn: expiresIn as jwt.SignOptions['expiresIn'] || '7d',
    }
  );
};

const sendTokenResponse = (userId: string, res: Response, statusCode: number, data: object) => {
  const token = signToken(userId);
  res.cookie('token', token, {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });
  res.status(statusCode).json({ success: true, token, ...data });
};

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password, companyName } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) throw new AppError('Email already registered', 409);

  let baseSlug = slugify(companyName, { lower: true, strict: true });
  let slug = baseSlug;
  let counter = 1;
  while (await Company.findOne({ slug })) {
    slug = `${baseSlug}-${counter++}`;
  }

  const tempId = new mongoose.Types.ObjectId();
  const company = await Company.create({
    name: companyName,
    slug,
    ownerId: tempId,
    contentSections: [
      { id: 'about',    type: 'about',    title: 'About Us',              content: `Welcome to ${companyName}. We are building the future.`,                                        visible: true, order: 0 },
      { id: 'life',     type: 'life',     title: `Life at ${companyName}`,content: 'We believe in work-life balance, continuous learning, and a culture of respect.',              visible: true, order: 1 },
      { id: 'values',   type: 'values',   title: 'Our Values',            content: 'Innovation. Integrity. Impact. These are not just words — they are how we operate every day.', visible: true, order: 2 },
      { id: 'benefits', type: 'benefits', title: 'Benefits & Perks',      content: 'Competitive salary, flexible hours, remote-first, health insurance, and learning budget.',     visible: true, order: 3 },
    ],
  });

  const user = await User.create({ name, email, password, companyId: company._id });
  company.ownerId = user._id;
  await company.save();

  sendTokenResponse(user._id.toString(), res, 201, {
    user:    { id: user._id, name: user.name, email: user.email },
    company: { id: company._id, slug: company.slug, name: company.name },
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password').populate('companyId');
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  const company = user.companyId as unknown as { slug: string; name: string; _id: string };

  sendTokenResponse(user._id.toString(), res, 200, {
    user:    { id: user._id, name: user.name, email: user.email },
    company: { id: company._id, slug: company.slug, name: company.name },
  });
});

export const logout = (_req: Request, res: Response): void => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.json({ success: true, message: 'Logged out successfully' });
};

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.user?._id).populate('companyId');
  if (!user) throw new AppError('User not found', 404);

  const company = user.companyId as unknown as { slug: string; name: string; _id: string };

  res.json({
    success: true,
    user:    { id: user._id, name: user.name, email: user.email },
    company: company ? { id: company._id, slug: company.slug, name: company.name } : null,
  });
});