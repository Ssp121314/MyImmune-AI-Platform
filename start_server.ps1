# MyImmune Website Server Starter
# PowerShell script to run the Python HTTP server

Write-Host "🚀 Starting MyImmune Website Server..." -ForegroundColor Green
Write-Host ""

# Check if Python is available
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✅ Python found: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python not found! Please install Python first." -ForegroundColor Red
    Write-Host "   Download from: https://www.python.org/downloads/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "📁 Current directory: $(Get-Location)" -ForegroundColor Cyan
Write-Host "🌐 Server will run at: http://localhost:8000" -ForegroundColor Cyan
Write-Host ""

# Check if server.py exists
if (-not (Test-Path "server.py")) {
    Write-Host "❌ server.py not found!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "🔄 Starting server..." -ForegroundColor Yellow
Write-Host "⏹️  Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

try {
    # Start the Python server
    python server.py
} catch {
    Write-Host "❌ Error starting server: $_" -ForegroundColor Red
    Read-Host "Press Enter to exit"
}
