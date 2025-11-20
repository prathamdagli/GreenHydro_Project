@echo off
echo Starting all services...

:: Start AI Flask server
start cmd /k "cd C:\Users\prath\OneDrive\Documents\GitHub\GreenHydro\GreenHydro\AI && py -3.12 app.py"

:: Start Backend server (Node/Express)
start cmd /k "cd C:\Users\prath\OneDrive\Documents\GitHub\GreenHydro\GreenHydro\backend && npm start"

:: Start Frontend server (React + Vite)
start cmd /k "cd C:\Users\prath\OneDrive\Documents\GitHub\GreenHydro\GreenHydro\frontend\project && npm run dev"

echo All services started. Check separate terminals for logs.
pause
