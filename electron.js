const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');

let mainWindow;

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false, // Disable nodeIntegration for security
      contextIsolation: true, // Enable context isolation for security
      webSecurity: true,
      preload: path.join(__dirname, 'preload.js') // Add preload script if needed
    },
    title: 'نظام إدارة العقارات - Real Estate Management System',
    show: false, // Don't show until ready
    autoHideMenuBar: true, // Hide menu bar by default
  });

  // Load the app
  const startUrl = isDev
    ? 'http://localhost:3005'  // Changed from 3000 to 3005 to match Vite config
    : `file://${path.join(__dirname, './dist/index.html')}`;

  mainWindow.loadURL(startUrl);

  // Show window when ready to prevent visual flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();

    // Focus on the window
    if (isDev) {
      mainWindow.webContents.openDevTools();
    }
  });

  // Emitted when the window is closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Create application menu
  createMenu();
}

function createMenu() {
  const template = [
    {
      label: 'ملف',
      submenu: [
        {
          label: 'تصدير البيانات',
          accelerator: 'CmdOrCtrl+E',
          click: () => {
            // Future: Export data functionality
            if (mainWindow) {
              mainWindow.webContents.executeJavaScript(`
                console.log('Export data functionality will be implemented');
              `);
            }
          }
        },
        { type: 'separator' },
        {
          label: 'خروج',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
          click: () => {
            app.quit();
          }
        }
      ]
    },
    {
      label: 'عرض',
      submenu: [
        {
          label: 'إعادة تحميل',
          accelerator: 'CmdOrCtrl+R',
          click: () => {
            if (mainWindow) {
              mainWindow.reload();
            }
          }
        },
        {
          label: 'إعادة تشغيل التطبيق',
          accelerator: 'CmdOrCtrl+Shift+R',
          click: () => {
            app.relaunch();
            app.exit();
          }
        },
        {
          label: 'تشغيل سريع',
          accelerator: 'CmdOrCtrl+Shift+L',
          click: () => {
            const { spawn } = require('child_process');
            const path = require('path');

            // Get the project directory
            const projectDir = path.dirname(__dirname);

            // Start the development server
            const devProcess = spawn('npm', ['run', 'dev'], {
              cwd: projectDir,
              detached: true,
              stdio: 'ignore'
            });

            devProcess.unref();

            // Show notification
            if (mainWindow) {
              mainWindow.webContents.executeJavaScript(`
                console.log('تم تشغيل خادم التطوير من القائمة');
              `);
            }
          }
        },
        {
          label: 'تكبير',
          accelerator: 'CmdOrCtrl+Plus',
          click: () => {
            if (mainWindow) {
              const currentZoom = mainWindow.webContents.getZoomLevel();
              mainWindow.webContents.setZoomLevel(currentZoom + 0.5);
            }
          }
        },
        {
          label: 'تصغير',
          accelerator: 'CmdOrCtrl+-',
          click: () => {
            if (mainWindow) {
              const currentZoom = mainWindow.webContents.getZoomLevel();
              mainWindow.webContents.setZoomLevel(currentZoom - 0.5);
            }
          }
        },
        {
          label: 'الحجم الطبيعي',
          accelerator: 'CmdOrCtrl+0',
          click: () => {
            if (mainWindow) {
              mainWindow.webContents.setZoomLevel(0);
            }
          }
        },
        { type: 'separator' },
        {
          label: 'شاشة كاملة',
          accelerator: 'F11',
          click: () => {
            if (mainWindow) {
              mainWindow.setFullScreen(!mainWindow.isFullScreen());
            }
          }
        }
      ]
    },
    {
      label: 'نافذة',
      submenu: [
        {
          label: 'تصغير',
          accelerator: 'CmdOrCtrl+M',
          click: () => {
            if (mainWindow) {
              mainWindow.minimize();
            }
          }
        },
        {
          label: 'إغلاق',
          accelerator: 'CmdOrCtrl+W',
          click: () => {
            if (mainWindow) {
              mainWindow.close();
            }
          }
        }
      ]
    }
  ];

  if (isDev) {
    template.push({
      label: 'تطوير',
      submenu: [
        {
          label: 'أدوات المطور',
          accelerator: 'F12',
          click: () => {
            if (mainWindow) {
              mainWindow.webContents.toggleDevTools();
            }
          }
        }
      ]
    });
  }

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// This method will be called when Electron has finished initialization
app.whenReady().then(createWindow).catch(err => {
  console.error('Failed to create window:', err);
});

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow().catch(err => {
      console.error('Failed to create window on activate:', err);
    });
  }
});

// Security: Prevent new window creation
app.on('web-contents-created', (event, contents) => {
  contents.on('new-window', (event, navigationUrl) => {
    event.preventDefault();
    require('electron').shell.openExternal(navigationUrl);
  });
});

// Handle restart app request from renderer
ipcMain.on('restart-app', () => {
  app.relaunch();
  app.exit();
});

// Handle quick launch request from renderer
ipcMain.on('quick-launch', () => {
  const { spawn } = require('child_process');
  const path = require('path');

  // Get the project directory
  const projectDir = path.dirname(__dirname);

  // Start the development server
  const devProcess = spawn('npm', ['run', 'dev'], {
    cwd: projectDir,
    detached: true,
    stdio: 'ignore'
  });

  devProcess.unref();

  // Show notification
  if (mainWindow) {
    mainWindow.webContents.executeJavaScript(`
      console.log('تم تشغيل خادم التطوير');
      if (window.Notification && Notification.permission === 'granted') {
        new Notification('تشغيل سريع', {
          body: 'تم تشغيل خادم التطوير بنجاح'
        });
      }
    `);
  }
});