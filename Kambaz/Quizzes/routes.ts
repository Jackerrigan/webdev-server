import QuizzesDao from "./dao";

function grade(quiz: any, answers: any) {
  let score = 0;
  const results: Record<string, boolean> = {};
  for (const q of quiz.questions) {
    const a = answers[q._id];
    let ok = false;
    if (q.type === "MULTIPLE_CHOICE") ok = a === q.correctChoice;
    if (q.type === "TRUE_FALSE") ok = a === q.correctBool;
    if (q.type === "FILL_BLANK")
      ok =
        typeof a === "string" &&
        q.blanks.some(
          (b: string) => b.trim().toLowerCase() === a.trim().toLowerCase(),
        );
    results[q._id] = ok;
    if (ok) score += q.points;
  }
  return { score, results };
}

// Students must never receive correct answers with the quiz.
function redact(quiz: any) {
  const q = quiz.toObject ? quiz.toObject() : { ...quiz };
  q.questions = (q.questions ?? []).map(
    ({ correctChoice, correctBool, blanks, ...rest }: any) => ({
      ...rest,
      blanks: [],
    }),
  );
  return q;
}

// The answer key, sent back only after an attempt is submitted and only when
// the quiz's "show correct answers" setting allows it.
function answerKey(quiz: any) {
  const key: Record<string, any> = {};
  for (const q of quiz.questions)
    key[q._id] = {
      correctChoice: q.correctChoice,
      correctBool: q.correctBool,
      blanks: q.blanks,
    };
  return key;
}

export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const isFaculty = (req) => req.session["currentUser"]?.role === "FACULTY";

  app.get("/api/courses/:courseId/quizzes", async (req, res) => {
    const quizzes = await dao.findQuizzesForCourse(req.params.courseId);
    res.json(
      isFaculty(req)
        ? quizzes
        : quizzes.filter((q) => q.published).map(redact),
    );
  });
  app.post("/api/courses/:courseId/quizzes", async (req, res) => {
    if (!isFaculty(req)) return res.sendStatus(403);
    res.json(
      await dao.createQuiz({ ...req.body, course: req.params.courseId }),
    );
  });
  const isLoggedIn = (req) => !!req.session["currentUser"];

  app.get("/api/quizzes/:quizId", async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) return res.sendStatus(404);
    if (isFaculty(req)) return res.json(quiz);
    if (!quiz.published) return res.sendStatus(404);
    res.json(redact(quiz));
  });
  app.put("/api/quizzes/:quizId", async (req, res) => {
    if (!isFaculty(req)) return res.sendStatus(403);
    res.send(await dao.updateQuiz(req.params.quizId, req.body));
  });
  app.delete("/api/quizzes/:quizId", async (req, res) => {
    if (!isFaculty(req)) return res.sendStatus(403);
    res.send(await dao.deleteQuiz(req.params.quizId));
  });
  app.get("/api/quizzes/:quizId/attempts", async (req, res) => {
    const user = req.session["currentUser"];
    if (!user) return res.sendStatus(401);
    const attempts = await dao.findAttempts(req.params.quizId, user._id);
    const quiz = await dao.findQuizById(req.params.quizId);
    const out: any[] = attempts.map((x) => x.toObject());
    // Only the last attempt may show correct answers, and only if allowed.
    if (quiz && out.length > 0) {
      const max = quiz.multipleAttempts ? quiz.attempts : 1;
      const reveal =
        quiz.showCorrect === "Immediately" ||
        (quiz.showCorrect === "After last attempt" && out.length >= max);
      if (reveal) out[out.length - 1].answerKey = answerKey(quiz);
    }
    res.json(out);
  });
  app.post("/api/quizzes/:quizId/attempts", async (req, res) => {
    const user = req.session["currentUser"];
    if (!user) return res.sendStatus(401);
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) return res.sendStatus(404);
    const prior = await dao.findAttempts(quiz._id, user._id);
    const max = quiz.multipleAttempts ? quiz.attempts : 1;
    if (!quiz.published || prior.length >= max) return res.sendStatus(403);
    const { score, results } = grade(quiz, req.body.answers ?? {});
    const attempt = await dao.createAttempt({
      quiz: quiz._id,
      user: user._id,
      answers: req.body.answers,
      results,
      score,
      attemptNumber: prior.length + 1,
    });
    const reveal =
      quiz.showCorrect === "Immediately" ||
      (quiz.showCorrect === "After last attempt" && prior.length + 1 >= max);
    res.json({
      ...attempt.toObject(),
      ...(reveal ? { answerKey: answerKey(quiz) } : {}),
    });
  });
}
