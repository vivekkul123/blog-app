"use client";
import { createContext, useEffect, useState } from "react";
import { getBlogs, saveBlogs } from "@/utils/storage";

export const BlogContext = createContext();

export function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    setBlogs(getBlogs());
  }, []);

  useEffect(() => {
    saveBlogs(blogs);
  }, [blogs]);

  const addBlog = (blog) => {
    setBlogs((prev) => [
      {
        id: Date.now().toString(),
        views: 0,
        likes: [],
        createdAt: new Date().toISOString(),
        ...blog,
      },
      ...prev,
    ]);
  };

  const updateBlog = (id, data) => {
    setBlogs((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...data } : b))
    );
  };

  const deleteBlog = (id) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
  };

  const getBlogById = (id) =>
    blogs.find((b) => b.id === id);

  return (
    <BlogContext.Provider
      value={{ blogs, addBlog, updateBlog, deleteBlog, getBlogById }}
    >
      {children}
    </BlogContext.Provider>
  );
}
