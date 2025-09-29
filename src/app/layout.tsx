import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "SpaceXplore 🚀",
  description: "Explore the Universe - SpaceXplore Astronomy Website",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className="min-h-screen flex flex-col bg-black text-white"
        style={{
          backgroundImage: "url('/space-bg.jpg')",
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Navbar */}
        <header className="bg-black/70 backdrop-blur-md">
          <nav className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-2xl font-bold text-cyan-400">SpaceXplore 🚀</h1>
            <div className="space-x-6">
              <Link href="/" className="hover:text-cyan-300">Home</Link>
              <Link href="/planets" className="hover:text-cyan-300">Planets</Link>
              <Link href="/gallery" className="hover:text-cyan-300">Gallery</Link>
              <Link href="/discoveries" className="hover:text-cyan-300">Discoveries</Link>
              <Link href="/contact" className="hover:text-cyan-300">Contact</Link>
            </div>
          </nav>
        </header>

        {/* Main */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-black/80 py-6 text-center text-gray-300">
          <p>© 2025 SpaceXplore 🚀 | Astronomy for Everyone</p>
        </footer>
      </body>
    </html>
  );
}
