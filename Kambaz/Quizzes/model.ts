import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("QuizzesModel", schema);
export default model;
