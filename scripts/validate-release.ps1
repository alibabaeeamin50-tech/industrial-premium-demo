$ErrorActionPreference = "Continue"

$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$failures = [System.Collections.Generic.List[string]]::new()
$warnings = [System.Collections.Generic.List[string]]::new()

function Test-Jpeg {
    param([string]$Path)
    if (-not (Test-Path $Path)) { return $false }
    try {
        $bytes = [System.IO.File]::ReadAllBytes($Path)
        return $bytes.Length -ge 3 -and $bytes[0] -eq 0xFF -and $bytes[1] -eq 0xD8 -and $bytes[2] -eq 0xFF
    }
    catch { return $false }
}

Write-Host "Validating release from $ProjectRoot"

foreach ($required in @("package.json", "package-lock.json", "public\brand-mark.svg", "vite.config.ts", ".github\workflows\deploy.yml")) {
    $path = Join-Path $ProjectRoot $required
    if (-not (Test-Path $path)) { $failures.Add("Missing: $required") }
}

$requiredImages = @(
    "refractory-bricks.jpg",
    "refractory-mortar.jpg",
    "precast-refractories.jpg",
    "ceramic-fiber.jpg",
    "insulation-boards.jpg",
    "engineering-process.jpg",
    "industrial-engineering.jpg",
    "industrial-castables.jpg",
    "cement-industry.jpg",
    "petrochemical-industry.jpg",
    "energy-industry.jpg",
    "mining-industry.jpg",
    "page-hero\about.jpg",
    "page-hero\products.jpg",
    "page-hero\services.jpg",
    "page-hero\industries.jpg",
    "page-hero\projects.jpg",
    "page-hero\knowledge.jpg",
    "page-hero\contact.jpg"
)

foreach ($relative in $requiredImages) {
    $path = Join-Path $ProjectRoot ("public\images\" + $relative)
    if (-not (Test-Path $path)) {
        $failures.Add("Missing image: public/images/$relative")
    }
    elseif (-not (Test-Jpeg $path)) {
        $failures.Add("Invalid JPEG: public/images/$relative")
    }
}

$brand = Join-Path $ProjectRoot "public\brand-mark.svg"
if ((Test-Path $brand) -and ((Get-Content $brand -Raw) -match "(?i)<text|<img")) {
    $warnings.Add("brand-mark.svg may contain text or embedded image content")
}

$sourceFiles = Get-ChildItem -Path (Join-Path $ProjectRoot "src") -Recurse -File |
    Where-Object { $_.Extension -in ".ts", ".tsx", ".css" }

foreach ($file in $sourceFiles) {
    $content = Get-Content $file.FullName -Raw
    if ($content -match "(?i)https?://") {
        $warnings.Add("External URL found: " + $file.FullName.Substring($ProjectRoot.Length + 1))
    }
    if ($content -match '(?:["''`])/(?:images|brand-mark)') {
        $failures.Add("Absolute local asset path found: " + $file.FullName.Substring($ProjectRoot.Length + 1))
    }
}

$viteConfig = Get-Content (Join-Path $ProjectRoot "vite.config.ts") -Raw
if ($viteConfig -notmatch "/industrial-premium-demo/" -or $viteConfig -notmatch 'base:\s*') {
    $failures.Add("Vite GitHub Pages base configuration is incomplete")
}

Push-Location $ProjectRoot
try {
    $ciRestoreFailed = $false
    npm ci
    if ($LASTEXITCODE -ne 0) {
        $ciMessage = "npm ci failed in this Windows session"
        npm install
        if ($LASTEXITCODE -ne 0) {
            $failures.Add($ciMessage + "; npm install fallback also failed")
            $ciRestoreFailed = $true
        }
        else {
            $warnings.Add($ciMessage + "; dependencies restored with npm install")
        }
    }

    if (-not $ciRestoreFailed) {
        npm run build
        if ($LASTEXITCODE -ne 0) { $failures.Add("npm run build failed") }
    }
}
finally {
    Pop-Location
}

foreach ($built in @("dist\index.html", "dist\404.html")) {
    if (-not (Test-Path (Join-Path $ProjectRoot $built))) {
        $failures.Add("Missing build output: $built")
    }
}

foreach ($warning in $warnings) { Write-Warning $warning }

if ($failures.Count -gt 0) {
    Write-Host "`nFAIL"
    $failures | ForEach-Object { Write-Host " - $_" }
    exit 1
}

Write-Host "`nPASS - release validation completed successfully."
