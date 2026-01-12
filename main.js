const { app, BrowserWindow, Tray, screen, ipcMain, nativeImage, Notification } = require('electron');
const path = require('path');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

let tray = null;
let window = null;

const WINDOW_WIDTH = 320;
const WINDOW_HEIGHT = 450;

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width } = primaryDisplay.workAreaSize;

  window = new BrowserWindow({
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT,
    show: false, // Will show after load
    frame: false,
    fullscreenable: false,
    resizable: false,
    transparent: true,
    backgroundColor: '#00000000',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      backgroundThrottling: false
    },
    skipTaskbar: false, // Show in taskbar for now
    alwaysOnTop: true,
    x: 100,
    y: 100,
  });

  // In development, load from Vite dev server
  if (process.env.NODE_ENV === 'development') {
    window.loadURL('http://localhost:5174');
    window.webContents.openDevTools({ mode: 'detach' });
  } else {
    window.loadFile('dist/index.html');
  }

  // Show window when ready
  window.once('ready-to-show', () => {
    console.log('Window ready, showing now...');
    window.show();
  });

  // Don't hide on blur for now (for testing)
  // window.on('blur', () => {
  //   if (!window.webContents.isDevToolsOpened()) {
  //     window.hide();
  //   }
  // });
}

function createTray() {
  console.log('Creating tray icon...');

  // Load the icon from file using Buffer
  const iconPath = path.join(__dirname, 'assets', 'tray.png');
  console.log('Loading icon from:', iconPath);

  const fs = require('fs');
  const iconBuffer = fs.readFileSync(iconPath);
  console.log('Icon buffer size:', iconBuffer.length, 'bytes');

  let icon = nativeImage.createFromBuffer(iconBuffer);
  console.log('Icon loaded, size:', icon.getSize());
  console.log('Icon aspect ratio:', icon.getAspectRatio());
  console.log('Icon is empty?:', icon.isEmpty());

  // Don't use template image - might be causing the issue
  // icon.setTemplateImage(true);

  console.log('Creating Tray object...');
  tray = new Tray(icon);

  console.log('Tray object created, setting title...');
  // Use emoji for extra visibility
  tray.setTitle('⚡');
  tray.setToolTip('ServBar - Click to view running servers');

  console.log('Tray created successfully');

  tray.on('click', (event, bounds) => {
    console.log('Tray clicked at bounds:', bounds);
    toggleWindow();
  });

  tray.on('right-click', () => {
    console.log('Tray right-clicked');
    tray.popUpContextMenu();
  });
}

function toggleWindow() {
  if (window.isVisible()) {
    window.hide();
  } else {
    showWindow();
  }
}

function showWindow() {
  const trayBounds = tray.getBounds();
  const windowBounds = window.getBounds();

  const x = Math.round(trayBounds.x + (trayBounds.width / 2) - (windowBounds.width / 2));
  const y = Math.round(trayBounds.y + trayBounds.height + 4);

  window.setPosition(x, y, false);
  window.show();
  window.focus();
}

// Server detection functions
async function getRunningServers() {
  try {
    // Common development ports
    const ports = [3000, 3001, 4200, 5000, 5173, 5174, 8000, 8080, 8888, 9000];
    const servers = [];

    for (const port of ports) {
      try {
        const { stdout } = await execPromise(
          `lsof -i :${port} -sTCP:LISTEN -t -n -P | head -1`
        );

        if (stdout.trim()) {
          const pid = stdout.trim();
          const { stdout: processInfo } = await execPromise(
            `ps -p ${pid} -o command=`
          );

          servers.push({
            port,
            pid,
            command: processInfo.trim(),
            status: 'running'
          });
        }
      } catch (err) {
        // Port not in use, skip
      }
    }

    return servers;
  } catch (error) {
    console.error('Error detecting servers:', error);
    return [];
  }
}

async function killServer(pid) {
  try {
    await execPromise(`kill -9 ${pid}`);
    return { success: true };
  } catch (error) {
    console.error('Error killing server:', error);
    return { success: false, error: error.message };
  }
}

// IPC Handlers
ipcMain.handle('get-servers', async () => {
  return await getRunningServers();
});

ipcMain.handle('kill-server', async (event, pid) => {
  return await killServer(pid);
});

app.whenReady().then(() => {
  console.log('App is ready, creating tray and window...');
  createTray();
  createWindow();

  // Don't hide dock icon for now (for testing/visibility)
  // if (app.dock) {
  //   app.dock.hide();
  // }

  // Show notification to confirm app started
  const notification = new Notification({
    title: 'ServBar Started',
    body: 'Window should now be visible on your screen!',
    silent: false
  });
  notification.show();

  console.log('App initialization complete');
});

app.on('window-all-closed', (e) => {
  e.preventDefault();
});
