import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow hover:shadow-lg">
      <h2 className="text-xl font-semibold mb-1">{blog.title}</h2>
      <p className="text-sm text-slate-500 mb-3">
        by {blog.author}
      </p>

      <div className="flex justify-between text-sm text-slate-500 mb-4">
        <span>👁 {blog.views}</span>
        <span>❤️ {blog.likes.length}</span>
      </div>

      <Link
        href={`/blogs/${blog.id}`}
        className="text-indigo-600 font-medium"
      >
        Read more →
      </Link>
    </div>
  );
}
