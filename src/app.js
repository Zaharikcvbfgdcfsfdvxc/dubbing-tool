const express = require('express');
const multer = require('multer');
const path = require('path');
const { parseTranscriptText } = require('./utils/transcriptParser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for handling file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '../public')));

// Endpoint for uploading WAV files and text document
app.post('/upload', upload.fields([{ name: 'wavFiles', maxCount: 10 }, { name: 'txtFile' }]), (req, res) => {
  const wavFiles = req.files['wavFiles'];
  const txtFile = req.files['txtFile'] ? req.files['txtFile'][0] : null;

  if (!wavFiles || !txtFile) {
    return res.status(400).json({ message: 'Please upload WAV files and a text document.' });
  }

  // Process the text file to get transcripts and translations
  const transcriptMap = parseTranscriptText(txtFile.buffer.toString());

  // Process each WAV file and generate new audio files
  const results = wavFiles.map(file => {
    const baseName = path.basename(file.originalname, '.wav');
    const transcriptData = transcriptMap.get(baseName.toLowerCase()) || {};
    const newFileName = `${baseName}_dub.wav`;
    
    // Logic to generate new audio files would go here

    return {
      name: newFileName,
      transcript: transcriptData.transcript || 'Not found',
      translation: transcriptData.translation || 'Not found',
    };
  });

  res.json({ message: 'Files processed successfully.', results });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});