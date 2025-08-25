import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Mini Blog",
  description: "Mini blog with JWT auth"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-gray-200 dark:border-gray-800">
          <nav className="container flex items-center justify-between py-4">
            <Link href="/" className="text-xl font-semibold">Mini Blog</Link>
            <div className="flex gap-3">
              <Link href="/login" className="btn-secondary">Login</Link>
              <Link href="/register" className="btn">Register</Link>
            </div>
          </nav>
        </header>
        <main className="container py-8">{children}</main>
      </body>
    </html>
  );
}
