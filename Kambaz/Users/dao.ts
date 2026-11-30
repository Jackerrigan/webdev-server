import { v4 as uuidv4 } from "uuid";
export default function UsersDao(db) {
  let { users } = db;
  const createUser = (user) => {
    const newUser = { ...user, _id: uuidv4() };
    users = [...users, newUser];
    return newUser;
  };
  const findUserByUsername = (username) =>
    users.find((user) => user.username === username);
  const findUserByCredentials = (username, password) =>
    users.find((u) => u.username === username && u.password === password);
  const findUserById = (userId) => users.find((u) => u._id === userId);
  const updateUser = (userId, user) =>
    (users = users.map((u) => (u._id === userId ? { ...u, ...user } : u)));
  return {
    createUser,
    findUserByUsername,
    findUserByCredentials,
    findUserById,
    updateUser,
  };
}
