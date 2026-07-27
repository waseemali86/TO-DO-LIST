const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 480,
    height: 780,
    minWidth: 380,
    minHeight: 600,
    resizable: true,
    autoHideMenuBar: true, // hides the default File/Edit/View menu bar
    icon: path.join(__dirname, 'icon.png'), // optional, add your own icon.png (256x256) in this folder
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');

  // Uncomment the line below if you want DevTools open by default while testing
  // win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
