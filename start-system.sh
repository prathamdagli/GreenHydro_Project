#!/bin/bash

echo "Starting GreenHydro System..."
echo

echo "Starting AI Model Server..."
cd AI
gnome-terminal --title="AI Model Server" -- bash -c "python app.py; exec bash" &
cd ..

echo "Starting Backend Server..."
cd backend
gnome-terminal --title="Backend Server" -- bash -c "npm start; exec bash" &
cd ..

echo "Starting Frontend..."
cd frontend/project
gnome-terminal --title="Frontend" -- bash -c "npm run dev; exec bash" &
cd ..

echo
echo "All components are starting..."
echo
echo "AI Model Server: http://127.0.0.1:5000"
echo "Backend Server:  http://127.0.0.1:3001"
echo "Frontend:        http://localhost:5173"
echo
echo "Press Ctrl+C to stop all processes..."
wait
