import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  weeklyCreditHours: {
    type: Number,
    required: true,
    min: 1,
    max: 6,
  },
  colorTag: {
    type: String,
    default: "#A8D8EA",
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Course || mongoose.model("Course", courseSchema);
