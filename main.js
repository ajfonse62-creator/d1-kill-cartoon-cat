const { app, BrowserWindow } = require('electron');
const path = require('path');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1024,
    height: 640,
    autoHideMenuBar: true,
    backgroundColor: '#030503',
    icon: path.join(__dirname, 'icon.ico')
  });
  win.loadFile('index.html');
});

app.on('window-all-closed', () => app.quit());
