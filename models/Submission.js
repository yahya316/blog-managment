import mongoose from 'mongoose';

const SubmissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['community_project', 'resource', 'suggestion', 'guest_blog'], required: true },
  title: { type: String, required: function() { return this.type !== 'suggestion'; } },
  content: { type: String, required: function() { return this.type === 'guest_blog' || this.type === 'suggestion'; } },
  description: { type: String, required: function() { return this.type === 'community_project' || this.type === 'resource'; } },
  url: { type: String, required: function() { return this.type === 'resource'; } },
  category: { type: String, required: function() { return this.type === 'resource'; } },
  thumbnail: { type: String, required: function() { return this.type === 'guest_blog'; } }, // Added for guest blogs
  links: [{ type: String }],
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Submission || mongoose.model('Submission', SubmissionSchema);