@echo off
echo Starting GreenHydro System...
echo.

echo Starting AI Model Server...
cd AI
start "AI Model Server" cmd /k "python app.py"
cd ..

echo Starting Backend Server...
cd backend
start "Backend Server" cmd /k "npm start"
cd ..

echo Starting Frontend...
cd frontend/project
start "Frontend" cmd /k "npm run dev"
cd ..

echo.
echo All components are starting...
echo.
echo AI Model Server: http://127.0.0.1:5000
echo Backend Server:  http://127.0.0.1:3001
echo Frontend:        http://localhost:5173
echo.
echo Press any key to exit...
pause > nul
