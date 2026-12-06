import EnrollmentsDao from "./dao";
export default function enrollmentsRoute(app) {
  const dao = EnrollmentsDao();
  const resolveUserId = (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return null;
      }
      uid = currentUser._id;
    }
    return uid;
  };
  const enrollIntoCourse = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    res.json(await dao.enrollUserInCourse(uid, req.params.cid));
  };

  const unenrollFromCourse = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    await dao.unenrollUserFromCourse(uid, req.params.cid);
    res.sendStatus(200);
  };
  app.post("/api/users/:uid/courses/:cid", enrollIntoCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollFromCourse);
}
