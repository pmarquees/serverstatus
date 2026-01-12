const fs = require('fs');
const path = require('path');

// A valid minimal 16x16 black PNG with three white horizontal bars (server icon)
const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAP0lEQVQ4jWNgGAWjYEgD////Z2BgYGD4//8/wwMGhv8P/jMwMPxnYPjPwMDA8J/h/4P///8zMDAw/GdgYBgFgxgAANrjC//Z964JAAAAAElFTkSuQmCC';

const pngBuffer = Buffer.from(pngBase64, 'base64');
const iconPath = path.join(__dirname, 'assets', 'tray.png');

fs.writeFileSync(iconPath, pngBuffer);
console.log('Tray icon created at:', iconPath);
console.log('File size:', fs.statSync(iconPath).size, 'bytes');
