const assignment = {
  id: 1,
  title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10",
  completed: false,
  score: 0,
};
const myAssignment = {
  id: 2,
  title: "custom assignment",
  description: "Do whatever the hell you want",
  due: "2030-01-01",
  completed: true,
  score: 100,
};
const getAssignmentTitle = (req, res) => {
  res.json(assignment.title);
};
const setAssignmentTitle = (req, res) => {
  const { newTitle } = req.params;
  assignment.title = newTitle;
  res.json(assignment);
};
const getMyAssignmentTitle = (req, res) => {
  res.json(myAssignment.title);
};
const setMyAssignmentTitle = (req, res) => {
  const { newTitle } = req.params;
  myAssignment.title = newTitle;
  res.json(myAssignment);
};
const getMyAssignmentScore = (req, res) => {
  res.json(myAssignment.score);
};
const setMyAssignmentScore = (req, res) => {
  myAssignment.score = parseInt(req.params.newScore);
  res.json(myAssignment);
};
const getMyAssignmentCompleted = (req, res) => {
  res.json(myAssignment.completed);
};
const setMyAssignmentCompleted = (req, res) => {
  myAssignment.completed = req.params.completed === "true";
  res.json(myAssignment);
};
const getMyAssignmentDescription = (req, res) => {
  res.json(myAssignment.description);
};
const setMyAssignmentDescription = (req, res) => {
  myAssignment.description = req.params.description;
  res.json(myAssignment);
};
export default function WorkingWithRemoteObjects(app) {
  const getAssignment = (req, res) => {
    res.json(assignment);
  };
  const getMyAssignment = (req, res) => {
    res.json(myAssignment);
  };
  app.get("/lab5/assignment", getAssignment);
  app.get("/lab5/assignment/title", getAssignmentTitle);
  app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);
  app.get("/lab5/module", getMyAssignment);
  app.get("/lab5/module/title", getMyAssignmentTitle);
  app.get("/lab5/module/title/:newTitle", setMyAssignmentTitle);
  app.get("/lab5/module/score", getMyAssignmentScore);
  app.get("/lab5/module/score/:newScore", setMyAssignmentScore);
  app.get("/lab5/module/completed", getMyAssignmentCompleted);
  app.get("/lab5/module/completed/:completed", setMyAssignmentCompleted);
  app.get("/lab5/module/description", getMyAssignmentDescription);
  app.get("/lab5/module/description/:updated", setMyAssignmentDescription);
}
