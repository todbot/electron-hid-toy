import { app, BrowserWindow, ipcMain, shell } from 'electron'
import { join } from 'path'
import HID from 'node-hid'

function createMainWindow() {
  const window = new BrowserWindow({
    width: 1024,
    height: 600,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js')
    }
  })

  window.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https:')) shell.openExternal(url)
    return { action: 'deny' }
  })
  window.webContents.on('will-navigate', (event) => event.preventDefault())

  // set by electron-vite dev server
  if (process.env.ELECTRON_RENDERER_URL) {
    window.loadURL(process.env.ELECTRON_RENDERER_URL)
    window.webContents.openDevTools({ mode: 'detach' })
  }
  else {
    window.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  // node-hid lives in main process, renderer is sandboxed
  ipcMain.handle('hid:devices', () => HID.devicesAsync())
  ipcMain.handle('app:versions', () => ({
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node
  }))

  createMainWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
