import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Apna Parivaar",
  description: "Digital Family Management with Smart Relationships & RBAC",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-6">
          <header className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-brand-600" />
              <h1 className="text-xl font-semibold">Apna Parivaar</h1>
            </div>
            <nav className="flex items-center gap-4 text-sm text-gray-600">
              <a href="#features" className="hover:text-gray-900">Features</a>
              <a href="#roles" className="hover:text-gray-900">Roles</a>
              <a href="#contact" className="hover:text-gray-900">Contact</a>
            </nav>
          </header>
          {children}
          <footer className="mt-16 border-t pt-6 text-xs text-gray-500">
            © {new Date().getFullYear()} Apna Parivaar
          </footer>
        </div>
      </body>
    </html>
  );
}
