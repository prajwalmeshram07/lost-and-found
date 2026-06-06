Write-Host "Starting automated installation of AI dependencies..."
Write-Host "This will take a significant amount of time (downloading ~5GB+ of tools) and will run in the background."

# 1. Install Visual Studio Build Tools with C++ workloads
Write-Host "Installing Visual Studio Build Tools..."
winget install Microsoft.VisualStudio.2022.BuildTools --silent --accept-package-agreements --accept-source-agreements --override "--quiet --wait --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"

# 2. Install NVIDIA CUDA Toolkit
Write-Host "Installing NVIDIA CUDA Toolkit 12.x..."
winget install Nvidia.CUDA --silent --accept-package-agreements --accept-source-agreements

# 3. Force refresh Environment Variables in the current session
Write-Host "Refreshing Environment Variables..."
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
# Try to dynamically load vcvars64.bat if it exists
$vcvars = "C:\Program Files (x86)\Microsoft Visual Studio\2022\BuildTools\VC\Auxiliary\Build\vcvars64.bat"
if (Test-Path $vcvars) {
    cmd.exe /c "call `"$vcvars`" && set" | ForEach-Object {
        if ($_ -match "^(.*?)=(.*)$") {
            Set-Item -Force -Path "Env:\$($matches[1])" -Value "$($matches[2])"
        }
    }
}

# 4. Install AutoGPTQ from the custom fork
Write-Host "Compiling AutoGPTQ from source..."
cd "c:\lost and found\ai_service\AutoGPTQ"
pip install -vvv --no-build-isolation -e .

# 5. Start the AI Server
Write-Host "Starting the AI Server..."
cd "c:\lost and found\ai_service"
python -m uvicorn main:app --reload
