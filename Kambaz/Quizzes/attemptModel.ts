import mongoose from "mongoose";
import schema from "./attemptSchema";
const attemptModel = mongoose.model("QuizAttemptModel", schema);
export default attemptModel;
