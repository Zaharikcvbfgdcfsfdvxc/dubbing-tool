const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for handling file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  }
});

const upload = multer({ storage });

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '../public')));

// Route for uploading WAV files and text document
app.post('/upload', upload.fields([{ name: 'wavFiles', maxCount: 10 }, { name: 'txtFile', maxCount: 1 }]), (req, res) => {
  // Handle file processing logic here
  res.json({ message: 'Files uploaded successfully', files: req.files });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});