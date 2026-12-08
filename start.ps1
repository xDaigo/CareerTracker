Set-Location $PSScriptRoot

Write-Host "Starting CareerTrack..." -ForegroundColor Cyan

# Check Docker Engine
docker info --format '{{.ServerVersion}}' 2>$null | Out-Null

if ($LASTEXITCODE -ne 0) {
    Write-Host "Starting Docker Desktop..."
    docker desktop start
}

# Wait for Docker Engine
$dockerReady = $false

for ($i = 0; $i -lt 30; $i++) {
    docker info --format '{{.ServerVersion}}' 2>$null | Out-Null

    if ($LASTEXITCODE -eq 0) {
        $dockerReady = $true
        break
    }

    Start-Sleep -Seconds 2
}

if (-not $dockerReady) {
    throw "Docker Engine is not available."
}

# Start PostgreSQL
Write-Host "Starting PostgreSQL..." -ForegroundColor Yellow

docker compose up -d

if ($LASTEXITCODE -ne 0) {
    throw "Unable to start PostgreSQL."
}

# Wait for PostgreSQL
$dbReady = $false

for ($i = 0; $i -lt 30; $i++) {
    docker compose exec -T db pg_isready `
        -U careertrack -d careertrack | Out-Null

    if ($LASTEXITCODE -eq 0) {
        $dbReady = $true
        break
    }

    Start-Sleep -Seconds 2
}

if (-not $dbReady) {
    throw "PostgreSQL is not ready."
}

# Start FastAPI
if (-not (Get-NetTCPConnection -LocalPort 8000 `
    -State Listen -ErrorAction SilentlyContinue)) {

    Start-Process powershell.exe `
        -WorkingDirectory "$PSScriptRoot\backend" `
        -ArgumentList '-NoExit', '-Command',
        "& '.\.venv\Scripts\python.exe' -m uvicorn app.main:app --reload"
} else {
    Write-Warning "Port 8000 is already in use."
}

# Start React
if (-not (Get-NetTCPConnection -LocalPort 5173 `
    -State Listen -ErrorAction SilentlyContinue)) {

    Start-Process powershell.exe `
        -WorkingDirectory "$PSScriptRoot\frontend" `
        -ArgumentList '-NoExit', '-Command',
        "npm.cmd run dev -- --strictPort"
} else {
    Write-Warning "Port 5173 is already in use."
}

Write-Host "Startup commands completed." -ForegroundColor Green

Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend:  http://localhost:8000/docs"