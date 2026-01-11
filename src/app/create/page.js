"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import { BlogContext } from "@/context/BlogContext";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Create() {
  const { addBlog } = useContext(BlogContext);
  const { user } = useAuth();
  const router = useRouter();

  const submit = (e) => {
    e.preventDefault();

    addBlog({
      title: e.target.title.value,
      content: e.target.content.value,
      author: user.username,
    });

    router.push("/");
  };

  return (
    <ProtectedRoute>
      <form onSubmit={submit} className="bg-white p-6 rounded shadow">
        <input
          name="title"
          placeholder="Title"
          className="border p-2 w-full mb-4"
          required
        />
        <textarea
          name="content"
          placeholder="Content"
          className="border p-2 w-full mb-4"
          rows="6"
          required
        />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">
          Publish
        </button>
      </form>
    </ProtectedRoute>
  );
}
