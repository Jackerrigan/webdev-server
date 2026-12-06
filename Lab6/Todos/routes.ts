import TodosDao from "./dao";
export default function TodoRoutes(app: any) {
  const dao = TodosDao();
  app.get("/api/todos", async (req, res) => {
    const todos =
      req.query.completed === "true"
        ? await dao.findCompletedTodos()
        : await dao.findAllTodos();
    res.json(todos);
  });
  app.get("/api/todos/:todoId", async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    if (!todo) {
      res.sendStatus(404);
      return;
    }
    res.json(todo);
  });
  app.post("/api/todos", async (req, res) => {
    res.json(await dao.createTodo(req.body));
  });
  app.put("/api/todos/:todoId", async (req, res) => {
    await dao.updateTodo(req.params.todoId, req.body);
    res.json(await dao.findTodoById(req.params.todoId));
  });
  app.delete("/api/todos/:todoId", async (req, res) => {
    await dao.deleteTodo(req.params.todoId);
    res.sendStatus(200);
  });
}
