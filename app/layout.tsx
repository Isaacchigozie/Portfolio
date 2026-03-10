import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio - Isaac Chigozie",
  description: "Full-stack developer building innovative web solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <nav className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">Portfolio</h1>
            <ul className="flex gap-6 text-sm font-medium">
              <li><a href="#projects" className="hover:text-blue-600">Projects</a></li>
              <li><a href="#about" className="hover:text-blue-600">About</a></li>
              <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
            </ul>
          </div>
        </nav>
        {children}
        <footer className="bg-gray-900 text-white text-center py-6 mt-12">
          <p>© 2026 Isaac Chigozie. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
