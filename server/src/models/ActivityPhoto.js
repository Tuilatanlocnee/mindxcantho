import mongoose from 'mongoose';

const activityPhotoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['classroom', 'teacher-student', 'workshop', 'project-demo'],
    },
    categoryLabel: { type: String, required: true },
    caption: { type: String, default: '' },
    image: { type: String, required: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

activityPhotoSchema.index({ order: 1 });

export const ActivityPhoto = mongoose.model('ActivityPhoto', activityPhotoSchema);
