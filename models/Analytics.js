import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  type: { type: String, enum: ['blog', 'project', 'page'], required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  comments: { type: Number, default: 0 },
  lastViewedAt: { type: Date, default: Date.now },
});

analyticsSchema.index({ targetId: 1, type: 1 });

export default mongoose.models.Analytics || mongoose.model('Analytics', analyticsSchema);