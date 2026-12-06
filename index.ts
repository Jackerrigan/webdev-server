import cors from "cors";
import "dotenv/config";
import express from "express";
import session, { SessionOptions } from "express-session";
import mongoose from "mongoose";
import Hello from "./Hello";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import db from "./Kambaz/Database";
import EnrollmentsRoute from "./Kambaz/Enrollments/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import QuizRoutes from "./Kambaz/Quizzes/routes";
import UserRoutes from "./Kambaz/Users/routes";
import Lab5 from "./Lab5";
import TodoRoutes from "./Lab6/Todos/routes";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
mongoose
  .connect(CONNECTION_STRING)
  .then(() => console.log("MongoDB connected:", mongoose.connection.name))
  .catch((err) => console.error("MongoDB connection error:", err));
mongoose.connection.on("disconnected", () =>
  console.log("MongoDB disconnected"),
);
console.log(CONNECTION_STRING);

const app = express();
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  }),
);
const sessionOptions: SessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}

app.use(session(sessionOptions));
app.use(express.json());
const dbStatus = (req: express.Request, res: express.Response) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.json({
    status: states[mongoose.connection.readyState],
    database: mongoose.connection.name,
    host: mongoose.connection.host,
  });
};
app.get("/api/db-status", dbStatus);
app.get("/lab6/status", dbStatus);
UserRoutes(app, db);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);
QuizRoutes(app);
EnrollmentsRoute(app);
TodoRoutes(app);
app.listen(process.env.PORT || 4000);
Lab5(app);
Hello(app);
