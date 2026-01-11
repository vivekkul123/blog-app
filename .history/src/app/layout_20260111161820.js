import "./globals.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { BlogProvider } from "@/context/BlogContext";
import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <AuthProvider>
            <BlogProvider>
              <Navbar />
              <main className="max-w-6xl mx-auto px-4 py-8">
                {children}
              </main>
            </BlogProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
