import React from "react";
import { FaRegFileWord } from "react-icons/fa";

const Home = () => {
  const handleFileChange = (e) => {
    console.log(e)
  };
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40">
      {/* CARD */}
      <div className="border border-slate-700 rounded-lg shadow-md px-6 py-10 max-w-2xl w-full text-center bg-slate-900 flex flex-col items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-3 text-white">
            Convert Word to PDF Online
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed">
            Easily convert your Word documents to high-quality PDF files in
            seconds. No installation required, fast, secure, and completely free
            to use.
          </p>
        </div>

        {/* FILE INPUT */}
        <input
          type="file"
          accept=".doc,.docx"
          onChange={handleFileChange}
          className="hidden"
          id="Fileinput"
        />

        <label
          htmlFor="Fileinput"
          className="flex items-center gap-2 cursor-pointer px-6 py-3 bg-slate-800 text-slate-200 rounded-md border border-slate-700 hover:bg-slate-700 transition"
        >
          <FaRegFileWord className="h-5 w-5 text-indigo-400" />
          <span className="font-medium">Choose Word File</span>
        </label>

        {/* BUTTON */}
        <button className="px-6 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition shadow-sm">
          Convert File
        </button>
      </div>
    </div>
  );
};

export default Home;
