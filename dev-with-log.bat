@echo off
echo Starting development server with logging...
nodemon --exec "npx tsx server.ts" --watch server.ts --watch src --ext ts,tsx,js,jsx > dev.log 2>&1
echo Development server started. Check dev.log for output.
pause