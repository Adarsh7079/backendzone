import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema({
  problem: {
    type: String,
    required: true,
  },
  practiceUrl: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true,
  },
  category: {  // Main category (user selects during upload)
    type: String,
    required: true,
  },
  topic: {  // NEW: Specific topic/technique (array, graph, two pointer, etc.)
    type: String,
    required: true,
  },
  isPaid: {
    type: Boolean,
    default: false,
    index: true,
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  }
}, { timestamps: true });

problemSchema.index({ category: 1, isPaid: 1, topic: 1, difficulty: 1 });

export default mongoose.models.Problem || mongoose.model('Problem', problemSchema);
