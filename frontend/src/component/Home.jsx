import { useState } from "react";
import axios from "axios";
import { FaRegFileWord } from "react-icons/fa";

const Home = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [downloadError, setDownloadError] = useState("");

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0] || null);
    setStatusMessage("");
    setDownloadError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await axios.post("/convertFile", formData, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", selectedFile.name.replace(/\.[^/.]+$/, "") + ".pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();

      setSelectedFile(null);
      setDownloadError("");
      setStatusMessage("File converted successfully.");
    } catch (error) {
      console.error(error);
      setStatusMessage("");
      setDownloadError("Conversion failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40">
      <div className="border border-slate-700 rounded-lg shadow-md px-6 py-10 max-w-2xl w-full text-center bg-slate-900 flex flex-col items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-3 text-white">Convert Word to PDF Online</h1>

          <p className="text-sm text-slate-300 leading-relaxed">
            Easily convert your Word documents to high-quality PDF files in seconds.
            No installation required, fast, secure, and completely free to use.
          </p>
        </div>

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

        {selectedFile && <p className="text-sm text-slate-300">Selected file: {selectedFile.name}</p>}

        <button
          onClick={handleSubmit}
          disabled={!selectedFile}
          className="px-6 py-2 bg-indigo-500 text-white disabled:bg-gray-600 disabled:pointer-events-none rounded-md hover:bg-indigo-600 transition shadow-sm"
        >
          Convert File
        </button>

        {statusMessage && <p className="text-sm text-green-400">{statusMessage}</p>}
        {downloadError && <p className="text-sm text-red-400">{downloadError}</p>}
      </div>
    </div>
  );
};

export default Home;
