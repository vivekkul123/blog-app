"use client";
export const dynamic = "force-dynamic";

import { useEffect, useState, useContext } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { BlogContext } from "@/context/BlogContext";

export default function Profile() {
  const { user } = useAuth();
  const { blogs } = useContext(BlogContext);
  const [myBlogs, setMyBlogs] = useState([]);

  useEffect(() => {
    if (user) {
      setMyBlogs(blogs.filter(b => b.author === user.username));
    }
  }, [user, blogs]);

  if (!user) return null;

  return (
    <ProtectedRoute>
      <div className="bg-slate-800 p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <p><strong>Username:</strong> {user.username}</p>
        <p className="mt-2">
          <strong>Total Blogs:</strong> {myBlogs.length}
        </p>
      </div>
    </ProtectedRoute>
  );
}
