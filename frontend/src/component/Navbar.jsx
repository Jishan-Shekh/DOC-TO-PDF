import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full shadow-lg bg-linear-to-r from-slate-900 to-slate-800">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40">
        <div className="flex items-center justify-between h-16">
          <h1
            className="font-bold text-xl sm:text-2xl text-white tracking-wide"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Word<span className="text-green-500">To</span>PDF
          </h1>

          <a
            href="/"
            className="font-semibold text-base sm:text-lg text-white hover:text-green-400 transition hover:scale-125"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Home
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;