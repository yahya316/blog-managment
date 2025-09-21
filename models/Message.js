import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'read'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

messageSchema.index({ status: 1 });

export default mongoose.models.Message || mongoose.model('Message', messageSchema);