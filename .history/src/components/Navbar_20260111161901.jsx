"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();

  return (
    <nav className="bg-slate-800 text-white-600 shadow">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          NextBlog
        </Link>

        <div className="flex items-center font-bold gap-4 ">
          <Link className="hover:underline cursor-pointer" href="/">
            Blogs
          </Link>
          {user && (
            <Link className="hover:underline cursor-pointer" href="/create">
              Create
            </Link>
          )}
          {user && (
            <Link className="hover:underline cursor-pointer" href="/profile">
              Profile
            </Link>
          )}

          {user ? (
            <button
              onClick={logout}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
