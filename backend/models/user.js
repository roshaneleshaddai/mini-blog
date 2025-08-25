import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

const users = []; // In-memory user store

export const UserModel = {
  findByEmail: (email) => users.find(u => u.email.toLowerCase() == email.toLowerCase()),
  findById: (id) => users.find(u => u.id === id),
  create: async ({ username, email, password }) => {
    const hashed = await bcrypt.hash(password, 10);
    const user = { id: uuidv4(), username, email, password: hashed, createdAt: new Date().toISOString() };
    users.push(user);
    return { ...user, password: undefined };
  },
  verifyPassword: async (user, password) => bcrypt.compare(password, user.password),
  toPublic: (user) => ({ id: user.id, username: user.username, email: user.email, createdAt: user.createdAt })
};
