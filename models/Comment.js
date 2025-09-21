// import mongoose from 'mongoose';

// const commentSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
//   guestName: { type: String },
//   guestEmail: { type: String },
//   content: { type: String, required: true },
//   type: { type: String, enum: ['blog', 'project'], required: true },
//   targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
//   status: { type: String, enum: ['pending', 'approved'], default: 'pending' },
//   createdAt: { type: Date, default: Date.now },
// });

// commentSchema.index({ targetId: 1, type: 1, status: 1 });

// export default mongoose.models.Comment || mongoose.model('Comment', commentSchema);


import mongoose from 'mongoose';

const CommentSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['blog'] },
  blogSlug: { type: String, required: true },
  content: { type: String, required: true },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Comment || mongoose.model('Comment', CommentSchema);