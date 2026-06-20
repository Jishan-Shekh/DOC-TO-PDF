import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800">
      <div className="max-w-screen-2xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">

        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} <span className="text-white font-medium">WordToPDF</span>
        </p>

        <p className="text-xs text-slate-500">
          Built for fast & secure document conversion
        </p>

      </div>
    </footer>
  );
};

export default Footer;