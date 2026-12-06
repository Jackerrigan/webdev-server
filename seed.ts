import "dotenv/config";
import mongoose from "mongoose";
import assignments from "./Kambaz/Database/assignments.json";
import courses from "./Kambaz/Database/courses.json";
import enrollments from "./Kambaz/Database/enrollments.json";
import modules from "./Kambaz/Database/modules.json";
import users from "./Kambaz/Database/users.json";
import assignmentModel from "./Kambaz/Assignments/model";
import courseModel from "./Kambaz/Courses/model";
import enrollmentModel from "./Kambaz/Enrollments/model";
import moduleModel from "./Kambaz/Modules/model";
import userModel from "./Kambaz/Users/model";

// Adds documents from the Kambaz/Database JSON files that are not already in
// the database (matched by _id, and by username for users).
// Never updates or deletes existing documents.
const sets: { name: string; model: any; docs: any[]; uniq?: string }[] = [
  { name: "users", model: userModel, docs: users, uniq: "username" },
  { name: "courses", model: courseModel, docs: courses },
  { name: "modules", model: moduleModel, docs: modules },
  { name: "assignments", model: assignmentModel, docs: assignments },
  { name: "enrollments", model: enrollmentModel, docs: enrollments },
];

(async () => {
  await mongoose.connect(
    process.env.DATABASE_CONNECTION_STRING ||
      "mongodb://127.0.0.1:27017/kambaz",
  );
  console.log("Connected to db:", mongoose.connection.name);
  for (const { name, model, docs, uniq } of sets) {
    let added = 0;
    for (const d of docs) {
      const match: any[] = [{ _id: d._id }];
      if (uniq) match.push({ [uniq]: d[uniq] });
      if (await model.exists({ $or: match })) continue;
      await model.create(d);
      added++;
    }
    console.log(
      `${name}: added ${added} of ${docs.length}, total ${await model.countDocuments()}`,
    );
  }
  await mongoose.disconnect();
})();
