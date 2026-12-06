import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    _id: String,
    type: {
      type: String,
      enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_BLANK"],
    },
    title: String,
    points: { type: Number, default: 1 },
    text: String,
    choices: [String],
    correctChoice: Number,
    correctBool: Boolean,
    blanks: [String],
  },
  { _id: false },
);

const schema = new mongoose.Schema(
  {
    _id: String,
    course: String,
    title: { type: String, default: "New Quiz" },
    description: String,
    type: { type: String, default: "Graded Quiz" },
    group: { type: String, default: "Quizzes" },
    shuffle: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 20 },
    multipleAttempts: { type: Boolean, default: false },
    attempts: { type: Number, default: 1 },
    showCorrect: { type: String, default: "Immediately" },
    accessCode: { type: String, default: "" },
    oneAtATime: { type: Boolean, default: true },
    webcam: { type: Boolean, default: false },
    lockAfterAnswer: { type: Boolean, default: false },
    due: String,
    available: String,
    until: String,
    published: { type: Boolean, default: false },
    questions: [questionSchema],
  },
  { collection: "quizzes" },
);

export default schema;
