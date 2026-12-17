import mongoose from 'mongoose';

const programSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['robotics', 'coding', 'digital-art'],
    },
    categoryLabel: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    tagline: { type: String, default: '' },
    ageRange: { type: String, required: true },
    duration: { type: String, default: 'Theo lộ trình cấp độ' },
    image: { type: String, required: true },
    summary: { type: String, required: true },
    curriculum: { type: [String], default: [] },
    outcomes: { type: [String], default: [] },
    leadValue: { type: String, required: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

programSchema.index({ category: 1, order: 1 });

export const Program = mongoose.model('Program', programSchema);
