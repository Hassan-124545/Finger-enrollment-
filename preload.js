const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  enroll: (empId) => ipcRenderer.invoke('enroll', empId),
  verify: (empId) => ipcRenderer.invoke('verify', empId)
});
