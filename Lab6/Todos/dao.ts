import { v4 as uuidv4 } from "uuid";
import model from "./model";
export default function TodosDao() {
  const findAllTodos = () => model.find();
  const findCompletedTodos = () => model.find({ completed: true });
  const findTodoById = (todoId: string) => model.findById(todoId);
  const createTodo = (todo: object) => model.create({ ...todo, _id: uuidv4() });
  const updateTodo = (todoId: string, todo: object) =>
    model.updateOne({ _id: todoId }, { $set: todo });
  const deleteTodo = (todoId: string) => model.deleteOne({ _id: todoId });
  const seedTodos = async () => {
    if ((await model.countDocuments()) === 0) {
      await model.create({
        _id: uuidv4(),
        title: "Learn Mongoose",
        completed: false,
        description: "",
      });
    }
  };
  return {
    findAllTodos,
    findCompletedTodos,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
  };
}
