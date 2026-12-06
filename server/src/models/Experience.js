import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true, maxlength: 120 },
    company: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, trim: true, maxlength: 120 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    summary: { type: String, required: true, maxlength: 600 },
    achievements: [{ type: String, maxlength: 300 }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

experienceSchema.index({ order: 1, startDate: -1 });

export default mongoose.model('Experience', experienceSchema);
