import mongoose from "mongoose";

const studySessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  plannedDuration: {
    type: Number,
    required: true,
    min: 0,
  },
  actualDuration: {
    type: Number,
    default: 0,
    min: 0,
  },
  date: {
    type: Date,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  notes: {
    type: String,
    default: "",
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.StudySession || mongoose.model("StudySession", studySessionSchema);
