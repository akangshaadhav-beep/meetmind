@echo off
echo Starting MeetMind Application...
echo.
echo Starting Backend Server...
start cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak > nul
echo.
echo Starting Frontend Server...
start cmd /k "cd frontend && npm run dev"
echo.
echo Both servers are starting!
echo Backend: http://localhost:3001
echo Frontend: http://localhost:5173
echo.
pause
