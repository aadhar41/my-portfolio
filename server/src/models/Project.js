import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },
    category: {
      type: String,
      enum: ['professional', 'independent'],
      default: 'professional',
    },
    company: { type: String, trim: true, maxlength: 120 },
    period: { type: String, trim: true, maxlength: 60 },
    summary: { type: String, required: true, maxlength: 400 },
    description: { type: String, maxlength: 4000 },
    technologies: [{ type: String, trim: true, maxlength: 40 }],
    liveUrl: { type: String, trim: true, match: /^https?:\/\/.+/ },
    sourceUrl: { type: String, trim: true, match: /^https?:\/\/.+/ },
    imageUrl: { type: String, trim: true, match: /^https?:\/\/.+/ },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ featured: 1, order: 1 });

export default mongoose.model('Project', projectSchema);
