"use client";
import { useContext } from "react";
import { BlogContext } from "@/context/BlogContext";
import { useAuth } from "@/context/AuthContext";
import BlogCard from "@/components/BlogCard";
import Link from "next/link";

export default function HomePage() {
  const { blogs } = useContext(BlogContext);
  const { user } = useAuth();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Latest Blogs</h1>

        {user && (
          <Link
            href="/create"
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
          >
            + New Blog
          </Link>
        )}
      </div>

      {blogs.length === 0 && (
        <p className="text-slate-500">No blogs published yet.</p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {blogs.map(blog => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}
