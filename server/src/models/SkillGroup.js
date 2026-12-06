import mongoose from 'mongoose';

const skillGroupSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, unique: true, trim: true, maxlength: 80 },
    items: [{ type: String, trim: true, maxlength: 60 }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

skillGroupSchema.index({ order: 1, category: 1 });

export default mongoose.model('SkillGroup', skillGroupSchema);
