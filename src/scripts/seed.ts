// import dotenv from 'dotenv';
// dotenv.config();
// import mongoose from 'mongoose';
// import { User } from '../models/User.model';
// import { Company } from '../models/Company.model';
// import { Job } from '../models/Job.model';

// const JOBS_DATA = [
//   { title: 'Full Stack Engineer', workPolicy: 'Remote', location: 'Berlin, Germany', department: 'Product', employmentType: 'Full time', experienceLevel: 'Senior', jobType: 'Temporary', salaryRange: 'AED 8K–12K / month', slug: 'full-stack-engineer-berlin' },
//   { title: 'Business Analyst', workPolicy: 'Hybrid', location: 'Riyadh, Saudi Arabia', department: 'Customer Success', employmentType: 'Part time', experienceLevel: 'Mid-level', jobType: 'Permanent', salaryRange: 'USD 4K–6K / month', slug: 'business-analyst-riyadh' },
//   { title: 'Software Engineer', workPolicy: 'Remote', location: 'Berlin, Germany', department: 'Sales', employmentType: 'Contract', experienceLevel: 'Senior', jobType: 'Permanent', salaryRange: 'SAR 10K–18K / month', slug: 'software-engineer-berlin' },
//   { title: 'Marketing Manager', workPolicy: 'Hybrid', location: 'Boston, United States', department: 'Engineering', employmentType: 'Part time', experienceLevel: 'Mid-level', jobType: 'Temporary', salaryRange: 'AED 8K–12K / month', slug: 'marketing-manager-boston' },
//   { title: 'UX Researcher', workPolicy: 'Hybrid', location: 'Boston, United States', department: 'Engineering', employmentType: 'Full time', experienceLevel: 'Senior', jobType: 'Permanent', salaryRange: 'USD 4K–6K / month', slug: 'ux-researcher-boston' },
//   { title: 'AI Product Manager', workPolicy: 'On-site', location: 'Athens, Greece', department: 'Operations', employmentType: 'Full time', experienceLevel: 'Junior', jobType: 'Internship', salaryRange: 'INR 8L–15L / year', slug: 'ai-product-manager-athens' },
//   { title: 'Frontend Engineer', workPolicy: 'Hybrid', location: 'Athens, Greece', department: 'Engineering', employmentType: 'Part time', experienceLevel: 'Junior', jobType: 'Temporary', salaryRange: 'USD 80K–120K / year', slug: 'frontend-engineer-athens' },
//   { title: 'Data Analyst', workPolicy: 'On-site', location: 'Dubai, United Arab Emirates', department: 'Customer Success', employmentType: 'Full time', experienceLevel: 'Mid-level', jobType: 'Permanent', salaryRange: 'AED 8K–12K / month', slug: 'data-analyst-dubai' },
//   { title: 'Mobile Developer (Flutter)', workPolicy: 'Hybrid', location: 'Athens, Greece', department: 'Operations', employmentType: 'Part time', experienceLevel: 'Senior', jobType: 'Permanent', salaryRange: 'USD 80K–120K / year', slug: 'mobile-developer-flutter-athens' },
//   { title: 'DevOps Engineer', workPolicy: 'Hybrid', location: 'Dubai, United Arab Emirates', department: 'Customer Success', employmentType: 'Contract', experienceLevel: 'Junior', jobType: 'Internship', salaryRange: 'USD 80K–120K / year', slug: 'devops-engineer-dubai' },
//   { title: 'Cloud Architect', workPolicy: 'Remote', location: 'Dubai, United Arab Emirates', department: 'Customer Success', employmentType: 'Contract', experienceLevel: 'Mid-level', jobType: 'Permanent', salaryRange: 'SAR 10K–18K / month', slug: 'cloud-architect-dubai' },
//   { title: 'Machine Learning Engineer', workPolicy: 'Remote', location: 'Boston, United States', department: 'Sales', employmentType: 'Contract', experienceLevel: 'Senior', jobType: 'Temporary', salaryRange: 'INR 8L–15L / year', slug: 'machine-learning-engineer-boston' },
//   { title: 'Product Designer', workPolicy: 'Remote', location: 'Istanbul, Turkey', department: 'Customer Success', employmentType: 'Full time', experienceLevel: 'Mid-level', jobType: 'Temporary', salaryRange: 'SAR 10K–18K / month', slug: 'product-designer-istanbul' },
//   { title: 'Backend Developer', workPolicy: 'Hybrid', location: 'Bangalore, India', department: 'Product', employmentType: 'Part time', experienceLevel: 'Senior', jobType: 'Temporary', salaryRange: 'USD 80K–120K / year', slug: 'backend-developer-bangalore' },
//   { title: 'QA Engineer', workPolicy: 'Remote', location: 'Riyadh, Saudi Arabia', department: 'R&D', employmentType: 'Full time', experienceLevel: 'Senior', jobType: 'Temporary', salaryRange: 'AED 8K–12K / month', slug: 'qa-engineer-riyadh' },
//   { title: 'Solutions Consultant', workPolicy: 'Hybrid', location: 'Hyderabad, India', department: 'Engineering', employmentType: 'Contract', experienceLevel: 'Junior', jobType: 'Internship', salaryRange: 'AED 8K–12K / month', slug: 'solutions-consultant-hyderabad' },
//   { title: 'Technical Writer', workPolicy: 'On-site', location: 'Berlin, Germany', department: 'Sales', employmentType: 'Full time', experienceLevel: 'Junior', jobType: 'Permanent', salaryRange: 'SAR 10K–18K / month', slug: 'technical-writer-berlin' },
//   { title: 'Operations Associate', workPolicy: 'Hybrid', location: 'Bangalore, India', department: 'Analytics', employmentType: 'Contract', experienceLevel: 'Junior', jobType: 'Internship', salaryRange: 'SAR 10K–18K / month', slug: 'operations-associate-bangalore' },
//   { title: 'Customer Success Executive', workPolicy: 'Hybrid', location: 'Istanbul, Turkey', department: 'Customer Success', employmentType: 'Full time', experienceLevel: 'Junior', jobType: 'Temporary', salaryRange: 'SAR 10K–18K / month', slug: 'customer-success-executive-istanbul' },
//   { title: 'Sales Development Representative', workPolicy: 'Remote', location: 'Berlin, Germany', department: 'Marketing', employmentType: 'Full time', experienceLevel: 'Mid-level', jobType: 'Temporary', salaryRange: 'INR 8L–15L / year', slug: 'sales-development-representative-berlin' },
// ];

// async function seed() {
//   await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/careerforge');
//   console.log('Connected to MongoDB');

//   // Clear existing
//   await User.deleteMany({});
//   await Company.deleteMany({});
//   await Job.deleteMany({});

//   // Create Company 1 - TechCorp
//   const company1 = await Company.create({
//     name: 'TechCorp',
//     slug: 'techcorp',
//     tagline: 'Building the future, one commit at a time.',
//     description: 'TechCorp is a global technology company focused on developer tools, cloud infrastructure, and AI-powered products.',
//     website: 'https://techcorp.example.com',
//     industry: 'Technology',
//     size: '500–1000',
//     founded: '2015',
//     headquarters: 'Berlin, Germany',
//     isPublished: true,
//     brandTheme: {
//       primaryColor: '#0F172A',
//       secondaryColor: '#6366F1',
//       accentColor: '#F59E0B',
//       backgroundColor: '#FFFFFF',
//       textColor: '#0F172A',
//       fontFamily: 'Inter',
//       borderRadius: 'md',
//     },
//     contentSections: [
//       { id: 'about', type: 'about', title: 'About TechCorp', content: 'We are a team of builders, dreamers, and doers. Founded in 2015, TechCorp has grown from a 3-person startup to a global company serving millions of developers worldwide.', visible: true, order: 0 },
//       { id: 'life', type: 'life', title: 'Life at TechCorp', content: 'We are remote-first with hubs in Berlin, London, and Dubai. Expect async culture, no-meeting Fridays, and quarterly off-sites in amazing places.', visible: true, order: 1 },
//       { id: 'values', type: 'values', title: 'Our Values', content: 'Ship fast. Learn faster. We value curiosity, candor, and craft. We celebrate failures as learning opportunities and wins as team achievements.', visible: true, order: 2 },
//       { id: 'benefits', type: 'benefits', title: 'Benefits & Perks', content: 'Competitive salary, equity, full remote, $2000/year learning budget, health + dental, 30 days PTO, home office stipend.', visible: true, order: 3 },
//     ],
//     ownerId: new mongoose.Types.ObjectId(),
//   });

//   const user1 = await User.create({
//     name: 'Alex Recruiter',
//     email: 'recruiter@techcorp.com',
//     password: 'password123',
//     companyId: company1._id,
//   });
//   company1.ownerId = user1._id;
//   await company1.save();

//   // Create Company 2 - GrowFast
//   const company2 = await Company.create({
//     name: 'GrowFast',
//     slug: 'growfast',
//     tagline: 'Scaling businesses at the speed of ambition.',
//     description: 'GrowFast is a growth-stage SaaS company helping SMBs automate their sales and marketing workflows.',
//     website: 'https://growfast.example.com',
//     industry: 'SaaS',
//     size: '50–200',
//     founded: '2019',
//     headquarters: 'Boston, United States',
//     isPublished: true,
//     brandTheme: {
//       primaryColor: '#1A1A2E',
//       secondaryColor: '#E94560',
//       accentColor: '#0F3460',
//       backgroundColor: '#F8F9FA',
//       textColor: '#1A1A2E',
//       fontFamily: 'Inter',
//       borderRadius: 'lg',
//     },
//     contentSections: [
//       { id: 'about', type: 'about', title: 'About GrowFast', content: 'GrowFast was born out of frustration with clunky, expensive marketing tools. We build simple, powerful software that helps small teams punch above their weight.', visible: true, order: 0 },
//       { id: 'life', type: 'life', title: 'Life at GrowFast', content: 'Hybrid-first out of Boston, with team members across 12 countries. We move fast, make decisions with data, and genuinely care about our customers.', visible: true, order: 1 },
//       { id: 'values', type: 'values', title: 'Our Values', content: 'Customer obsession. Speed with intention. Radical transparency. We say what we mean and mean what we say.', visible: true, order: 2 },
//       { id: 'benefits', type: 'benefits', title: 'Benefits', content: 'Competitive comp, stock options, flexible PTO, $1500 learning budget, wellness stipend, and the best coffee you have ever tasted in our Boston HQ.', visible: true, order: 3 },
//     ],
//     ownerId: new mongoose.Types.ObjectId(),
//   });

//   const user2 = await User.create({
//     name: 'Jamie Growth',
//     email: 'recruiter@growfast.com',
//     password: 'password123',
//     companyId: company2._id,
//   });
//   company2.ownerId = user2._id;
//   await company2.save();

//   // Seed jobs — first 10 to TechCorp, next 10 to GrowFast
//   for (let i = 0; i < JOBS_DATA.length; i++) {
//     const j = JOBS_DATA[i];
//     const company = i < 10 ? company1 : company2;
//     await Job.create({
//       ...j,
//       companyId: company._id,
//       companySlug: company.slug,
//       postedAt: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000),
//       description: `We are looking for a talented ${j.title} to join our ${j.department} team. You will work on challenging problems and have real impact.`,
//       responsibilities: [
//         'Drive technical decisions and architecture',
//         'Collaborate with cross-functional teams',
//         'Mentor junior team members',
//         'Contribute to product roadmap discussions',
//       ],
//       requirements: [
//         `${j.experienceLevel} level experience`,
//         'Strong communication skills',
//         'Proven track record in similar role',
//         'Passion for building great products',
//       ],
//       benefits: [
//         'Competitive salary',
//         'Flexible working hours',
//         'Learning & development budget',
//         'Health insurance',
//       ],
//     });
//   }

//   console.log('✅ Seed complete!');
//   console.log('   TechCorp:  recruiter@techcorp.com / password123 → /techcorp/careers');
//   console.log('   GrowFast:  recruiter@growfast.com / password123 → /growfast/careers');
//   await mongoose.disconnect();
// }

// seed().catch(console.error);

import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { User } from '../models/User.model';
import { Company } from '../models/Company.model';
import { Job } from '../models/Job.model';
import { Application } from '../models/Application.model';

const MONGO_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/careerforge';

const JOBS_DATA = [
  { title: 'Full Stack Engineer', workPolicy: 'Remote', location: 'Berlin, Germany', department: 'Product', employmentType: 'Full time', experienceLevel: 'Senior', jobType: 'Temporary', salaryRange: 'AED 8K–12K / month', slug: 'full-stack-engineer-berlin' },
  { title: 'Business Analyst', workPolicy: 'Hybrid', location: 'Riyadh, Saudi Arabia', department: 'Customer Success', employmentType: 'Part time', experienceLevel: 'Mid-level', jobType: 'Permanent', salaryRange: 'USD 4K–6K / month', slug: 'business-analyst-riyadh' },
  { title: 'Software Engineer', workPolicy: 'Remote', location: 'Berlin, Germany', department: 'Sales', employmentType: 'Contract', experienceLevel: 'Senior', jobType: 'Permanent', salaryRange: 'SAR 10K–18K / month', slug: 'software-engineer-berlin' },
  { title: 'Marketing Manager', workPolicy: 'Hybrid', location: 'Boston, United States', department: 'Engineering', employmentType: 'Part time', experienceLevel: 'Mid-level', jobType: 'Temporary', salaryRange: 'AED 8K–12K / month', slug: 'marketing-manager-boston' },
  { title: 'UX Researcher', workPolicy: 'Hybrid', location: 'Boston, United States', department: 'Engineering', employmentType: 'Full time', experienceLevel: 'Senior', jobType: 'Permanent', salaryRange: 'USD 4K–6K / month', slug: 'ux-researcher-boston' },
  { title: 'AI Product Manager', workPolicy: 'On-site', location: 'Athens, Greece', department: 'Operations', employmentType: 'Full time', experienceLevel: 'Junior', jobType: 'Internship', salaryRange: 'INR 8L–15L / year', slug: 'ai-product-manager-athens' },
  { title: 'Frontend Engineer', workPolicy: 'Hybrid', location: 'Athens, Greece', department: 'Engineering', employmentType: 'Part time', experienceLevel: 'Junior', jobType: 'Temporary', salaryRange: 'USD 80K–120K / year', slug: 'frontend-engineer-athens' },
  { title: 'Data Analyst', workPolicy: 'On-site', location: 'Dubai, United Arab Emirates', department: 'Customer Success', employmentType: 'Full time', experienceLevel: 'Mid-level', jobType: 'Permanent', salaryRange: 'AED 8K–12K / month', slug: 'data-analyst-dubai' },
  { title: 'Mobile Developer (Flutter)', workPolicy: 'Hybrid', location: 'Athens, Greece', department: 'Operations', employmentType: 'Part time', experienceLevel: 'Senior', jobType: 'Permanent', salaryRange: 'USD 80K–120K / year', slug: 'mobile-developer-flutter-athens' },
  { title: 'DevOps Engineer', workPolicy: 'Hybrid', location: 'Dubai, United Arab Emirates', department: 'Customer Success', employmentType: 'Contract', experienceLevel: 'Junior', jobType: 'Internship', salaryRange: 'USD 80K–120K / year', slug: 'devops-engineer-dubai' },
  { title: 'Cloud Architect', workPolicy: 'Remote', location: 'Dubai, United Arab Emirates', department: 'Customer Success', employmentType: 'Contract', experienceLevel: 'Mid-level', jobType: 'Permanent', salaryRange: 'SAR 10K–18K / month', slug: 'cloud-architect-dubai' },
  { title: 'Machine Learning Engineer', workPolicy: 'Remote', location: 'Boston, United States', department: 'Sales', employmentType: 'Contract', experienceLevel: 'Senior', jobType: 'Temporary', salaryRange: 'INR 8L–15L / year', slug: 'machine-learning-engineer-boston' },
  { title: 'Product Designer', workPolicy: 'Remote', location: 'Istanbul, Turkey', department: 'Customer Success', employmentType: 'Full time', experienceLevel: 'Mid-level', jobType: 'Temporary', salaryRange: 'SAR 10K–18K / month', slug: 'product-designer-istanbul' },
  { title: 'Backend Developer', workPolicy: 'Hybrid', location: 'Bangalore, India', department: 'Product', employmentType: 'Part time', experienceLevel: 'Senior', jobType: 'Temporary', salaryRange: 'USD 80K–120K / year', slug: 'backend-developer-bangalore' },
  { title: 'QA Engineer', workPolicy: 'Remote', location: 'Riyadh, Saudi Arabia', department: 'R&D', employmentType: 'Full time', experienceLevel: 'Senior', jobType: 'Temporary', salaryRange: 'AED 8K–12K / month', slug: 'qa-engineer-riyadh' },
  { title: 'Solutions Consultant', workPolicy: 'Hybrid', location: 'Hyderabad, India', department: 'Engineering', employmentType: 'Contract', experienceLevel: 'Junior', jobType: 'Internship', salaryRange: 'AED 8K–12K / month', slug: 'solutions-consultant-hyderabad' },
  { title: 'Technical Writer', workPolicy: 'On-site', location: 'Berlin, Germany', department: 'Sales', employmentType: 'Full time', experienceLevel: 'Junior', jobType: 'Permanent', salaryRange: 'SAR 10K–18K / month', slug: 'technical-writer-berlin' },
  { title: 'Operations Associate', workPolicy: 'Hybrid', location: 'Bangalore, India', department: 'Analytics', employmentType: 'Contract', experienceLevel: 'Junior', jobType: 'Internship', salaryRange: 'SAR 10K–18K / month', slug: 'operations-associate-bangalore' },
  { title: 'Customer Success Executive', workPolicy: 'Hybrid', location: 'Istanbul, Turkey', department: 'Customer Success', employmentType: 'Full time', experienceLevel: 'Junior', jobType: 'Temporary', salaryRange: 'SAR 10K–18K / month', slug: 'customer-success-executive-istanbul' },
  { title: 'Sales Development Representative', workPolicy: 'Remote', location: 'Berlin, Germany', department: 'Marketing', employmentType: 'Full time', experienceLevel: 'Mid-level', jobType: 'Temporary', salaryRange: 'INR 8L–15L / year', slug: 'sales-development-representative-berlin' },
];

const CANDIDATES = [
  { name: 'Rahul Sharma', email: 'rahul@gmail.com', exp: '2 years', location: 'Bangalore' },
  { name: 'Priya Reddy', email: 'priya@gmail.com', exp: '4 years', location: 'Hyderabad' },
  { name: 'John Doe', email: 'john@gmail.com', exp: '5 years', location: 'Berlin' },
  { name: 'Sara Khan', email: 'sara@gmail.com', exp: '3 years', location: 'Dubai' },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('✅ MongoDB Connected');

  await Promise.all([
    User.deleteMany({}),
    Company.deleteMany({}),
    Job.deleteMany({}),
    Application.deleteMany({}),
  ]);

  // USERS
  const [user1, user2] = await User.create([
    { name: 'Alex Recruiter', email: 'recruiter@techcorp.com', password: 'password123' },
    { name: 'Jamie Growth', email: 'recruiter@growfast.com', password: 'password123' },
  ]);

  // COMPANIES
  const [company1, company2] = await Company.create([
    { name: 'TechCorp', slug: 'techcorp', isPublished: true, ownerId: user1._id },
    { name: 'GrowFast', slug: 'growfast', isPublished: true, ownerId: user2._id },
  ]);

  user1.companyId = company1._id;
  user2.companyId = company2._id;
  await Promise.all([user1.save(), user2.save()]);

  // JOBS
  const jobs = await Job.insertMany(
    JOBS_DATA.map((j, i) => {
      const company = i < 10 ? company1 : company2;
      return {
        ...j,
        companyId: company._id,
        companySlug: company.slug,
        description: `Hiring ${j.title}`,
        responsibilities: ['Build features', 'Collaborate'],
        requirements: ['Experience required'],
        benefits: ['Health insurance'],
      };
    })
  );

  // APPLICATIONS
  const applications = [];

  for (const job of jobs.slice(0, 10)) {
    const selected = CANDIDATES.sort(() => 0.5 - Math.random()).slice(0, 2);

    for (const c of selected) {
      applications.push({
        jobId: job._id,
        jobSlug: job.slug,
        jobTitle: job.title,
        companyId: job.companyId,
        companySlug: job.companySlug,
        fullName: c.name,
        email: c.email + Math.random().toString(36).substring(2, 5),
        phone: '9999999999',
        location: c.location,
        resumeUrl: 'https://resume.link',
        yearsOfExperience: c.exp,
        currentCompany: 'ABC Pvt Ltd',
        currentRole: 'Engineer',
        status: 'new',
      });
    }
  }

  await Application.insertMany(applications);

  console.log('🔥 Seed Done');
  console.log('TechCorp → recruiter@techcorp.com / password123');
  console.log('GrowFast → recruiter@growfast.com / password123');

  await mongoose.disconnect();
}

seed().catch(console.error);