// 1-----------------------------------------------------------------------------------------
// function logPath() {
//   console.log({
//     File: __filename,
//     Dir: __dirname
//   });
// }

// logPath();

// 2-----------------------------------------------------------------------------------------
// function getFileName(path) {
//   return path.split('/').pop();
// }

// // Example
// console.log(getFileName("/user/files/report.pdf"));

// 3-----------------------------------------------------------------------------------------
// function buildPath(obj) {
//   return obj.dir + "/" + obj.name + obj.ext;
// }

// console.log(
//   buildPath({ dir: "/folder", name: "app", ext: ".js" })
// );

// 4-----------------------------------------------------------------------------------------
// function getExtension(path) {
//   return path.slice(path.lastIndexOf('.'));
// }

// console.log(getExtension("/docs/readme.md"));

// 5-----------------------------------------------------------------------------------------
// function parsePath(path) {
//   const file = path.split('/').pop();
//   const dotIndex = file.lastIndexOf('.');

//   return {
//     Name: file.slice(0, dotIndex),
//     Ext: file.slice(dotIndex)
//   };
// }

// console.log(parsePath("/home/app/main.js"));

// 6-----------------------------------------------------------------------------------------
// function isAbsolute(path) {
//   return path.startsWith('/');
// }

// console.log(isAbsolute("/home/user/file.txt"));

// 7-----------------------------------------------------------------------------------------
// function joinSegments(...segments) {
//   return segments.join('/');
// }

// console.log(joinSegments("src", "components", "App.js"));

// 8-----------------------------------------------------------------------------------------
// const path = require('path');

// function resolvePath(relPath) {
//   return path.resolve(relPath);
// }

// console.log(resolvePath("./index.js"));

// 9-----------------------------------------------------------------------------------------
// function joinTwoPaths(path1, path2) {

//   if (!path1.endsWith('/')) path1 += '/';
//   return path1 + path2;
// }

// console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// 10-----------------------------------------------------------------------------------------
// const fs = require('fs');
    
// function deleteFileAsync(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.log("Error:", err.message);
//       return;
//     }
//     console.log(`The ${filePath.split('/').pop()} is deleted.`);
//   });
// }

// deleteFileAsync("/path/to/file.txt");

// 11-----------------------------------------------------------------------------------------
// const fs = require('fs');

// function createFolder(folderPath) {
//   try {
//     fs.mkdirSync(folderPath);
//     console.log("Success");
//   } catch (err) {
//     console.log("Error:", err.message);
//   }
// }

// createFolder("./newFolder");

// 12-----------------------------------------------------------------------------------------
// const EventEmitter = require('events');
// const myEmitter = new EventEmitter();

// myEmitter.on('login', (username) => {
//   console.log(`User logged in: ${username}`);
// });

// myEmitter.emit('login', "Ahmed");

// 13-----------------------------------------------------------------------------------------
// const fs = require('fs');

// function readFileSync(filePath) {
//   try {
//     const content = fs.readFileSync(filePath, 'utf8');
//     console.log(`The file content => "${content}"`);
//   } catch (err) {
//     console.log("Error:", err.message);
//   }
// }

// readFileSync("./notes.txt");

// 14-----------------------------------------------------------------------------------------
// const fs = require('fs');

// function readFileSyncLog(filePath) {
//   try {
//     const content = fs.readFileSync(filePath, 'utf8');
//     console.log(`The file content => "${content}"`);
//   } catch (err) {
//     console.log("Error:", err.message);
//   }
// }

// readFileSyncLog("./notes.txt");

// 15----------------------------------------------------------------------------------------
// const fs = require('fs');

// function writeFileAsync(filePath, content) {
//   fs.writeFile(filePath, content, (err) => {
//     if (err) {
//       console.log("Error:", err.message);
//       return;
//     }
//     console.log(`File saved successfully!`);
//   });
// }

// writeFileAsync("./async.txt", "Async save");

// 16----------------------------------------------------------------------------------------
// const fs = require('fs');

// function checkDirExists(path) {
//   const exists = fs.existsSync(path) && fs.lstatSync(path).isDirectory();
//   console.log(exists);
// }

// checkDirExists("./notes.txt");

// 17----------------------------------------------------------------------------------------
// const os = require('os');

// function getOSInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }

// console.log(getOSInfo());
