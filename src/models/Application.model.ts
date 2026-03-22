import mongoose, { Document, Schema } from 'mongoose';

export type ApplicationStatus =
  | 'new'
  | 'reviewing'
  | 'shortlisted'
  | 'interviewed'
  | 'offered'
  | 'rejected';

export interface IApplication extends Document {
  _id: mongoose.Types.ObjectId;
  jobId: mongoose.Types.ObjectId;
  jobSlug: string;
  jobTitle: string;
  companyId: mongoose.Types.ObjectId;
  companySlug: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  portfolioUrl: string;
  resumeUrl: string;
  coverLetter: string;
  yearsOfExperience: string;
  noticePeriod: string;
  expectedSalary: string;
  currentCompany: string;
  currentRole: string;
  status: ApplicationStatus;
  recruiterNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

const applicationSchema = new Schema<IApplication>(
  {
    jobId:       { type: Schema.Types.ObjectId, ref: 'Job',     required: true },
    jobSlug:     { type: String, required: true, index: true },
    jobTitle:    { type: String, required: true },
    companyId:   { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    companySlug: { type: String, required: true, index: true },

    fullName: { type: String, required: [true, 'Full name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    phone:             { type: String, default: '' },
    location:          { type: String, default: '' },
    linkedinUrl:       { type: String, default: '' },
    portfolioUrl:      { type: String, default: '' },
    resumeUrl:         { type: String, default: '' },
    coverLetter:       { type: String, default: '' },
    yearsOfExperience: { type: String, default: '' },
    noticePeriod:      { type: String, default: '' },
    expectedSalary:    { type: String, default: '' },
    currentCompany:    { type: String, default: '' },
    currentRole:       { type: String, default: '' },

    status: {
      type: String,
      enum: ['new', 'reviewing', 'shortlisted', 'interviewed', 'offered', 'rejected'],
      default: 'new',
    },
    recruiterNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

// Prevent duplicate applications for same job + email
applicationSchema.index({ jobSlug: 1, email: 1 }, { unique: true });
applicationSchema.index({ companySlug: 1, status: 1 });
applicationSchema.index({ companySlug: 1, createdAt: -1 });

export const Application = mongoose.model<IApplication>('Application', applicationSchema);