const express = require("express");
const multer = require("multer");
const docxtoPDF = require("docx-pdf");
const path = require("path");
const fs = require("fs");

const app = express();
const port = 3000;

// Allow CORS for development and proxy support
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Create folders if not exist
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

if (!fs.existsSync("files")) {
  fs.mkdirSync("files");
}

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

// Test Route
app.get("/", (req, res) => {
  res.send("DOC TO PDF backend is running.");
});

// Convert Route
app.post("/convertFile", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    console.log("File Received:", req.file.originalname);

    // PDF file name
    const pdfName = `${path.parse(req.file.originalname).name}.pdf`;

    // Output path
    const outputPath = path.join(__dirname, "files", pdfName);

    console.log("Output Path:", outputPath);

    docxtoPDF(req.file.path, outputPath, (err, result) => {
      if (err) {
        console.error("Conversion Error:", err);

        return res.status(500).json({
          success: false,
          message: "PDF conversion failed",
        });
      }

      console.log("Conversion Success");
      console.log(result);

      // Send file to Postman
      res.download(outputPath, pdfName, (downloadErr) => {
        if (downloadErr) {
          console.error("Download Error:", downloadErr);

          if (!res.headersSent) {
            return res.status(500).json({
              success: false,
              message: "File download failed",
            });
          }
        }

        console.log("File downloaded successfully");
      });
    });
  } catch (error) {
    console.error("Server Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
