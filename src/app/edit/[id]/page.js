"use client";
import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { BlogContext } from "@/context/BlogContext";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function EditBlog({ params }) {
  const { blogs, updateBlog } = useContext(BlogContext);
  const { user } = useAuth();
  const router = useRouter();

  const blog = blogs.find(b => b.id === params.id);

  const [title, setTitle] = useState(blog?.title || "");
  const [content, setContent] = useState(blog?.content || "");

  if (!blog) return <p>Blog not found</p>;
  if (user.username !== blog.author) return <p>Unauthorized</p>;

  const submit = (e) => {
    e.preventDefault();
    updateBlog(blog.id, { title, content });
    router.push(`/blogs/${blog.id}`);
  };

  return (
    <ProtectedRoute>
      <form onSubmit={submit} className="p-6 bg-white rounded shadow">
        <input value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea value={content} onChange={e=>setContent(e.target.value)} />
        <button>Update</button>
      </form>
    </ProtectedRoute>
  );
}
