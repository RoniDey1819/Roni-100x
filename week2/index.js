const fs = require('fs');

// fs.mkdir('my-folder', (err) => {
//   if (err) throw err;
// });

// fs.writeFile('./my-folder/newfile.txt', 'This is a new file.', (err) => {
//   if (err) throw err;
//   console.log('File created!');
// });

// fs.writeFile('newfile2.txt', 'This is a new file.', (err) => {
//   if (err) throw err;
//   console.log('File created!');
// });


// fs.writeFile('output.txt', 'Hello, world!', (err) => {
//   if (err) throw err;
//   console.log('File written successfully');
// });


// fs.readdir('./my-folder/', (err, files) => {
//   if (err) throw err;
//   console.log(files); // array of file/folder names
// });

fs.rmdir('my-folder', (err) => {
  if (err) throw err;
});