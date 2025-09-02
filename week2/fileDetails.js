const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

// Directory path
const filesDirectory = path.join(__dirname, 'my-folder');

// GET /files - Returns list of files
app.get('/files', (req, res) => {
  fs.readdir(filesDirectory, (err, files) => {
    if (err) {
      return res.status(500).send('Unable to read files directory');
    }
    res.status(200).json(files);
  });
});

// GET /file/:filename - Returns content of the file
app.get('/files/:filename', (req, res) => {
  const filePath = path.join(filesDirectory, req.params.filename);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      // File not found or other error
      return res.status(404).send('File not found');
    }
    res.status(200).send(data);
  });
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).send('404 Not Found');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

module.exports = app;
