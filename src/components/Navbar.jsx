"use client";

import { useState } from "react";

export default function Navbar() {
  const navItems = [
    "About",
    "Services",
    "Products",
    "Projects",
    "Gallery",
    "Contact",
  ];
  const [activeItem, setActiveItem] = useState("About");

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-sm border-b border-slate-300 shadow-sm bg-transparent">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="h-16 w-18 bg-white overflow-hidden">
            <img
              src="/images/marcg.jpeg"
              alt="MARCG logo"
              className="h-full w-full object-cover"
            />
          </div>
          <h1 className="text-2xl font-bold text-cyan-600 tracking-wider">
            MARCG DRONES
          </h1>
        </div>

        <div className="hidden md:flex items-center ml-auto">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setActiveItem(item)}
              className={`mx-3 text-base font-bold transition-colors duration-300 ${
                activeItem === item ? "text-cyan-600" : "text-white"
              }`}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
