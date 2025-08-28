@echo off
echo ======================================================
echo Building "كودر لمحاسبة العقارات" Installer for Windows
echo ======================================================

echo.
echo Step 1: Installing dependencies...
echo =================================
npm install

if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b %errorlevel%
)

echo.
echo Step 2: Building the application...
echo ================================
npm run electron-pack

if %errorlevel% neq 0 (
    echo Error: Failed to build the application
    pause
    exit /b %errorlevel%
)

echo.
echo Step 3: Installation files location...
echo ====================================
echo The installer has been created in the "dist-electron" folder.
echo Look for a file named similar to:
echo "كودر لمحاسبة العقارات Setup X.X.X.exe"

echo.
echo Installation Instructions:
echo =======================
echo 1. Navigate to the dist-electron folder
echo 2. Double-click the setup file
echo 3. Follow the installation wizard
echo 4. Launch the application from your desktop or Start menu

echo.
echo Note: You may need to run the installer as Administrator
echo if you encounter permission issues.

echo.
echo Build process completed successfully!
echo ====================================
pause