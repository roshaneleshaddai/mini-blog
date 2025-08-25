import { v4 as uuidv4 } from "uuid";

const posts = []; // In-memory posts store

export const PostModel = {
  all: () => posts,
  findById: (id) => posts.find(p => p.id === id),
  create: ({ title, content, authorId, authorName }) => {
    const post = {
      id: uuidv4(),
      title, content,
      authorId, authorName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    posts.unshift(post);
    return post;
  },
  update: (id, authorId, data) => {
    const idx = posts.findIndex(p => p.id === id);
    if (idx === -1) return null;
    const post = posts[idx];
    if (post.authorId !== authorId) return "forbidden";
    const updated = { ...post, ...data, updatedAt: new Date().toISOString() };
    posts[idx] = updated;
    return updated;
  },
  remove: (id, authorId) => {
    const idx = posts.findIndex(p => p.id === id);
    if (idx === -1) return null;
    const post = posts[idx];
    if (post.authorId !== authorId) return "forbidden";
    posts.splice(idx, 1);
    return true;
  }
};
