import mongoose from 'mongoose';

const likeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  guestIP: { type: String },
  type: { type: String, enum: ['blog', 'project'], required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
  createdAt: { type: Date, default: Date.now },
});

likeSchema.index({ userId: 1, targetId: 1, type: 1 });

export default mongoose.models.Like || mongoose.model('Like', likeSchema);