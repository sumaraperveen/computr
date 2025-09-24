import React from "react";
import "./globals.css";

export const metadata = {
  title: "Computer Accessories",
  description: "Simple computer accessories website",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="text-xl font-bold">Computer Accessories</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">
              Home
            </a>
            <a href="/about" className="hover:underline">
              About
            </a>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-gray-800 text-white text-center p-4 mt-8">
          © 2025 Computer Accessories
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
