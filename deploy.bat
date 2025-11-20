@echo off
echo 🚀 GreenHydro System Deployment Script
echo ======================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v16 or higher.
    pause
    exit /b 1
)

REM Check if Python 3.12 is installed
py -3.12 --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python 3.12 is not installed. Please install Python 3.12.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed
echo.

REM Setup AI Model
echo 📦 Setting up AI Model...
cd AI
if exist requirements.txt (
    py -3.12 -m pip install --upgrade pip setuptools wheel
    py -3.12 -m pip install -r requirements.txt
    echo ✅ AI dependencies installed
) else (
    echo ❌ requirements.txt not found in AI directory
    pause
    exit /b 1
)
cd ..

REM Setup Backend
echo 📦 Setting up Backend...
cd backend
if exist package.json (
    npm install
    echo ✅ Backend dependencies installed
) else (
    echo ❌ package.json not found in backend directory
    pause
    exit /b 1
)
cd ..

REM Setup Frontend
echo 📦 Setting up Frontend...
cd frontend\project
if exist package.json (
    npm install
    echo ✅ Frontend dependencies installed
) else (
    echo ❌ package.json not found in frontend\project directory
    pause
    exit /b 1
)
cd ..\..

REM Setup Blockchain (optional)
echo 📦 Setting up Blockchain...
cd blockchain
if exist package.json (
    npm install
    echo ✅ Blockchain dependencies installed
) else (
    echo ⚠️  package.json not found in blockchain directory (optional component)
)
cd ..

echo.
echo 🎉 Setup Complete!
echo.
echo 📋 Next Steps:
echo 1. Configure Firebase: Update backend\serviceAccountKey.json with your Firebase credentials
echo 2. Configure AI Model: Update AI\final.py with your CSV training dataset path
echo 3. Start the system:
echo    - AI Model: cd AI ^&^& py -3.12 app.py
echo    - Backend: cd backend ^&^& npm start
echo    - Frontend: cd frontend\project ^&^& npm run dev
echo.
echo 4. Test connections: node test-connections.js
echo 5. Visit: http://localhost:5173
echo.
echo 📖 For detailed instructions, see SETUP_GUIDE.md
pause
