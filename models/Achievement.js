import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  condition: {
    type: String,
    required: true,
    trim: true,
  },
  unlockedAt: {
    type: Date,
    default: Date.now,
  },
  icon: {
    type: String,
    default: "🏆",
    trim: true,
  },
});

export default mongoose.models.Achievement || mongoose.model("Achievement", achievementSchema);
