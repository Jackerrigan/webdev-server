import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    _id: String,
    quiz: String,
    user: String,
    answers: mongoose.Schema.Types.Mixed,
    results: mongoose.Schema.Types.Mixed,
    score: Number,
    attemptNumber: Number,
    submittedAt: { type: Date, default: Date.now },
  },
  { collection: "quizAttempts" },
);
export default schema;
