import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Project from './models/Project.js';
import Experience from './models/Experience.js';
import Profile from './models/Profile.js';
import SkillGroup from './models/SkillGroup.js';
import { profile, skills, projects, experience } from '../../client/src/data/sampleData.js';

async function run() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set');
  await connectDB(process.env.MONGODB_URI);

  await Promise.all([
    Profile.deleteMany({}),
    SkillGroup.deleteMany({}),
    Project.deleteMany({}),
    Experience.deleteMany({}),
  ]);

  await Profile.create({
    singletonKey: 'main',
    ...profile,
    statusText: 'Open to Senior Backend & Full-Stack Roles',
    contactHeading: "Let's build reliable systems together.",
    contactSubtext: 'Open to conversations about senior backend, Laravel, and full-stack MERN roles.',
    terminalStack: [
      { label: 'Backend', value: 'PHP 8 · Laravel · Yii2 · REST APIs' },
      { label: 'MERN', value: 'React · Vite · Node.js · Express' },
      { label: 'Data', value: 'MySQL · MongoDB · Query Tuning' },
      { label: 'Focus', value: 'Payments · Auth · High-Uptime Systems' },
      { label: 'Location', value: profile.location || 'Jaipur, Rajasthan, India' },
    ],
    metrics: [
      { value: '10+ yrs', label: 'Backend & Full-Stack Experience' },
      { value: '30%', label: 'Query Performance Gain at SimplifyVMS' },
      { value: '99.5%', label: 'Production System Uptime' },
      { value: '15+', label: 'Web & Mobile APIs Delivered' },
    ],
  });

  const skillDocs = Object.entries(skills).map(([category, items], index) => ({
    category,
    items,
    order: index + 1,
  }));
  await SkillGroup.insertMany(skillDocs);

  await Project.insertMany(projects);
  await Experience.insertMany(
    experience.map((e) => ({
      ...e,
      startDate: new Date(e.startDate),
      endDate: e.endDate ? new Date(e.endDate) : null,
    }))
  );

  console.log(
    `Seeded 1 profile, ${skillDocs.length} skill groups, ${projects.length} projects, and ${experience.length} experience items`
  );
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
