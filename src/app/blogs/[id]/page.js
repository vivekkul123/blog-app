"use client";

import { useContext } from "react";
import Link from "next/link";
import { BlogContext } from "@/context/BlogContext";
import { useAuth } from "@/context/AuthContext";

export default function BlogsPage() {
  const { blogs, deleteBlog } = useContext(BlogContext);
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Blogs</h1>

      {blogs.length === 0 && <p>No blogs yet.</p>}

      {blogs.map((blog) => (
        <div
          key={blog.id}
          className=" dark:bg-slate-800 p-5 rounded shadow mb-4"
        >
          <h2 className="text-xl font-semibold">{blog.title}</h2>
          <p className="text-gray-500">by {blog.author}</p>

          <div className="flex justify-between mt-3">
            <Link
              href={`/blogs/${blog.id}`}
              className="text-indigo-600"
            >
              Read →
            </Link>

            {user?.username === blog.author && (
              <div className="flex gap-4">
                <Link
                  href={`/edit/${blog.id}`}
                  className="text-blue-500"
                >
                  Edit
                </Link>
                <button
                  onClick={() => deleteBlog(blog.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
