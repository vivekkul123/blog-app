"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();

  return (
    <div className="max-w-md mx-auto bg-slate-800 p-6 rounded shadow">
      <input
        className="border p-2 w-full mb-4"
        placeholder="Username"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            login(e.target.value);
            router.push("/blogs");
          }
        }}
      />
      <p className="text-sm text-gray-500">Press Enter to login</p>
    </div>
  );
}
