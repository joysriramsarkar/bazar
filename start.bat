@echo off
echo Building project...
npm run build
echo Build complete.
echo Starting production server...
NODE_ENV=production tsx server.ts
pause