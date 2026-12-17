import mongoose from 'mongoose';

const studentProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['robotics', 'game', 'web-app', 'digital-art'],
    },
    categoryLabel: { type: String, required: true },
    studentName: { type: String, required: true, trim: true },
    studentAge: { type: String, default: '' },
    programName: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    videoUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

studentProjectSchema.index({ category: 1, order: 1 });

export const StudentProject = mongoose.model('StudentProject', studentProjectSchema);
