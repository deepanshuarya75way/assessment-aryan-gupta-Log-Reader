"use client";

import Link from "next/link";
import { Search, Box } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Products", href: "#" },
  { name: "Pricing", href: "#" }, 
];

export default function Navbar() {
  return (
    <header className="w-full bg-transparent px-2 py-2">
      <nav className="flex w-full items-center justify-between rounded-2xl bg-transparent px-6 py-3">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-black">
            <Box size={20} strokeWidth={2.2} />
          </div>

          <span className="text-lg font-semibold text-white">
            Log Insights
          </span>
        </div>

        {/* Center Links */}
        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="hidden items-center gap-3 lg:flex">


          {/* Button */}
          <button className="h-11 rounded-xl bg-white px-8 text-sm font-semibold text-black transition hover:bg-gray-200">
            Get started
          </button>
        </div>
      </nav>
    </header>
  );
}
