import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('hidToy', {
  devices: () => ipcRenderer.invoke('hid:devices'),
  versions: () => ipcRenderer.invoke('app:versions')
})
