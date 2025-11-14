const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 600,
    height: 400,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile('renderer/index.html');
}
const sdk = require('./sdk-mock/fingerprintSdk');
const db = require('./db/oracle');

ipcMain.handle('enroll', async (event, empId) => {
  const template = await sdk.enroll(empId);
  await db.saveTemplate(empId, template);
  return 'Enrollment complete';
});

ipcMain.handle('verify', async (event, empId) => {
  const storedTemplate = await db.getTemplate(empId);
  if(!storedTemplate) return 'No template found';
  const verified = await sdk.verify(empId, storedTemplate);
  await db.logScan(empId, verified);
  return verified ? 'Verified' : 'Not Verified';
});

app.whenReady().then(() => {
  createWindow();
});

app.on('window-all-closed', () => {
  if(process.platform !== 'darwin') app.quit();
});
