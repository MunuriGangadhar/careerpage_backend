import mongoose, { Document, Schema } from 'mongoose';

export interface IContentSection {
  id: string;
  type: 'about' | 'life' | 'values' | 'benefits' | 'team' | 'custom';
  title: string;
  content: string;
  visible: boolean;
  order: number;
}

export interface IBrandTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
}

export interface ICompany extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  website: string;
  industry: string;
  size: string;
  founded: string;
  headquarters: string;
  logoUrl: string;
  bannerUrl: string;
  cultureVideoUrl: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    facebook?: string;
  };
  brandTheme: IBrandTheme;
  contentSections: IContentSection[];
  isPublished: boolean;
  ownerId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const contentSectionSchema = new Schema<IContentSection>({
  id:      { type: String, required: true },
  type:    { type: String, enum: ['about','life','values','benefits','team','custom'], required: true },
  title:   { type: String, required: true },
  content: { type: String, default: '' },
  visible: { type: Boolean, default: true },
  order:   { type: Number, required: true },
});

const brandThemeSchema = new Schema<IBrandTheme>({
  primaryColor:   { type: String, default: '#0F172A' },
  secondaryColor: { type: String, default: '#6366F1' },
  accentColor:    { type: String, default: '#F59E0B' },
  backgroundColor:{ type: String, default: '#FFFFFF' },
  textColor:      { type: String, default: '#0F172A' },
  fontFamily:     { type: String, default: 'Inter' },
  borderRadius:   { type: String, enum: ['none','sm','md','lg','full'], default: 'md' },
});

const companySchema = new Schema<ICompany>(
  {
    name:            { type: String, required: [true, 'Company name is required'], trim: true },
    slug:            { type: String, required: true, unique: true, lowercase: true, trim: true,
                       match: [/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'] },
    tagline:         { type: String, default: '' },
    description:     { type: String, default: '' },
    website:         { type: String, default: '' },
    industry:        { type: String, default: '' },
    size:            { type: String, default: '' },
    founded:         { type: String, default: '' },
    headquarters:    { type: String, default: '' },
    logoUrl:         { type: String, default: '' },
    bannerUrl:       { type: String, default: '' },
    cultureVideoUrl: { type: String, default: '' },
    socialLinks: {
      linkedin:  { type: String, default: '' },
      twitter:   { type: String, default: '' },
      instagram: { type: String, default: '' },
      facebook:  { type: String, default: '' },
    },
    brandTheme:      { type: brandThemeSchema, default: () => ({}) },
    contentSections: { type: [contentSectionSchema], default: [] },
    isPublished:     { type: Boolean, default: false },
    ownerId:         { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

companySchema.index({ slug: 1 });
companySchema.index({ ownerId: 1 });

export const Company = mongoose.model<ICompany>('Company', companySchema);