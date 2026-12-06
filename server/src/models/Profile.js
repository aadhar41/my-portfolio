import mongoose from 'mongoose';

const metricSchema = new mongoose.Schema(
  {
    value: { type: String, required: true, trim: true, maxlength: 30 },
    label: { type: String, required: true, trim: true, maxlength: 80 },
  },
  { _id: false }
);

const terminalItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 40 },
    value: { type: String, required: true, trim: true, maxlength: 120 },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    singletonKey: { type: String, default: 'main', unique: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, required: true, trim: true, maxlength: 140 },
    statusText: {
      type: String,
      default: 'Open to Senior Backend & Full-Stack Roles',
      trim: true,
      maxlength: 120,
    },
    tagline: { type: String, required: true, trim: true, maxlength: 300 },
    location: { type: String, trim: true, maxlength: 120 },
    about: [{ type: String, trim: true, maxlength: 1000 }],
    email: { type: String, required: true, trim: true, maxlength: 140 },
    github: { type: String, trim: true, maxlength: 240 },
    linkedin: { type: String, trim: true, maxlength: 240 },
    resumeUrl: { type: String, default: '/resume.pdf', trim: true, maxlength: 240 },
    contactHeading: {
      type: String,
      default: "Let's build reliable systems together.",
      trim: true,
      maxlength: 160,
    },
    contactSubtext: {
      type: String,
      default: 'Open to conversations about senior backend, Laravel, and full-stack MERN roles.',
      trim: true,
      maxlength: 300,
    },
    terminalStack: [terminalItemSchema],
    metrics: [metricSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
