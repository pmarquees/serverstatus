// Create a simple PNG icon for the tray
const fs = require('fs');
const path = require('path');

// Simple 16x16 black icon with white server symbol
const iconData = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAdgAAAHYBTnsmCAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAB5SURBVDiNY2AYBfQOjP8Z/jMwMDAwMDD8///fgIGBgYGBgYGBgYGBgYGBgYGB4T/DfwYGBoYHjAz/HzD8Z2BgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBg+M/w/wEDA8N/hv8P/jMw/H/A8J+BgYGBgYGBYRQAAJG6BwVQjJ3xAAAAAElFTkSuQmCC',
  'base64'
);

const iconPath = path.join(__dirname, 'assets', 'tray-icon.png');
fs.writeFileSync(iconPath, iconData);
console.log('Icon created at:', iconPath);
