import { Request, Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import cloudinary from '../config/cloudinary';
import { AppError } from '../middleware/error.middleware';

const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);

export const uploadImage = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.file) throw new AppError('No file uploaded', 400);

  const result = await new Promise<{ secure_url: string; public_id: string }>(
    (resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: `careerforge/${req.user?._id}`,
            resource_type: 'image',
            transformation: [{ width: 1200, crop: 'limit' }, { quality: 'auto' }],
          },
          (error, result) => {
            if (error || !result) reject(error ?? new Error('Upload failed'));
            else resolve(result as { secure_url: string; public_id: string });
          }
        )
        .end(req.file!.buffer);
    }
  );

  res.json({ success: true, url: result.secure_url, publicId: result.public_id });
});