import mongoose, { Document, Schema } from 'mongoose';

export type WorkPolicy     = 'Remote' | 'Hybrid' | 'On-site';
export type EmploymentType = 'Full time' | 'Part time' | 'Contract';
export type ExperienceLevel= 'Junior' | 'Mid-level' | 'Senior';
export type JobType        = 'Permanent' | 'Temporary' | 'Internship';

export interface IJob extends Document {
  _id: mongoose.Types.ObjectId;
  companyId: mongoose.Types.ObjectId;
  companySlug: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  workPolicy: WorkPolicy;
  employmentType: EmploymentType;
  experienceLevel: ExperienceLevel;
  jobType: JobType;
  salaryRange: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  isActive: boolean;
  postedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const jobSchema = new Schema<IJob>(
  {
    companyId:       { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    companySlug:     { type: String, required: true, index: true },
    title:           { type: String, required: [true, 'Job title is required'], trim: true },
    slug:            { type: String, required: true },
    department:      { type: String, default: '' },
    location:        { type: String, required: true },
    workPolicy:      { type: String, enum: ['Remote','Hybrid','On-site'], required: true },
    employmentType:  { type: String, enum: ['Full time','Part time','Contract'], required: true },
    experienceLevel: { type: String, enum: ['Junior','Mid-level','Senior'], required: true },
    jobType:         { type: String, enum: ['Permanent','Temporary','Internship'], required: true },
    salaryRange:     { type: String, default: '' },
    description:     { type: String, default: '' },
    responsibilities:{ type: [String], default: [] },
    requirements:    { type: [String], default: [] },
    benefits:        { type: [String], default: [] },
    isActive:        { type: Boolean, default: true },
    postedAt:        { type: Date, default: Date.now },
  },
  { timestamps: true }
);

jobSchema.index({ companySlug: 1, isActive: 1 });
jobSchema.index({ companySlug: 1, slug: 1 }, { unique: true });
jobSchema.index({ title: 'text', department: 'text', location: 'text' });

export const Job = mongoose.model<IJob>('Job', jobSchema);