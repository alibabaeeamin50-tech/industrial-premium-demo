$ErrorActionPreference = "Continue"

$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$OutputDir = Join-Path $ProjectRoot "public\images\page-hero"

New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

$assets = @{
    "about.jpg" = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=86"
    "products.jpg" = "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1600&q=86"
    "services.jpg" = "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=86"
    "industries.jpg" = "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1600&q=86"
    "projects.jpg" = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=86"
    "knowledge.jpg" = "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=86"
    "contact.jpg" = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=86"
}

function Test-JpegSignature {
    param([string]$Path)

    if (-not (Test-Path $Path)) { return $false }
    $stream = [System.IO.File]::OpenRead($Path)
    try {
        $bytes = New-Object byte[] 3
        $null = $stream.Read($bytes, 0, 3)
        return (
            $bytes.Length -ge 3 -and
            $bytes[0] -eq 0xFF -and
            $bytes[1] -eq 0xD8 -and
            $bytes[2] -eq 0xFF
        )
    }
    finally {
        $stream.Dispose()
    }
}

$failed = 0

foreach ($name in $assets.Keys | Sort-Object) {
    $destination = Join-Path $OutputDir $name

    if ((Test-Path $destination) -and (Test-JpegSignature $destination)) {
        Write-Host "SKIP $name - valid existing JPEG"
        continue
    }

    $downloaded = $false
    for ($attempt = 1; $attempt -le 3; $attempt++) {
        $temp = Join-Path $env:TEMP ("industrial-demo-" + [guid]::NewGuid().ToString("N") + ".jpg")

        try {
            Invoke-WebRequest -Uri $assets[$name] -OutFile $temp -MaximumRedirection 5
            if (Test-JpegSignature $temp) {
                Move-Item -Path $temp -Destination $destination -Force
                Write-Host "SUCCESS $name"
                $downloaded = $true
                break
            }
            Write-Warning ("Attempt " + $attempt + ": invalid JPEG for " + $name)
        }
        catch {
            Write-Warning ("Attempt " + $attempt + ": " + $_.Exception.Message)
        }
        finally {
            if (Test-Path $temp) {
                Remove-Item -Force $temp
            }
        }

        Start-Sleep -Seconds 1
    }

    if (-not $downloaded) {
        Write-Warning "FAIL $name"
        $failed++
    }
}

if ($failed -gt 0) {
    Write-Host "Asset download completed with $failed failure(s). Existing project files were preserved."
    exit 1
}

Write-Host "All page hero assets are available."
