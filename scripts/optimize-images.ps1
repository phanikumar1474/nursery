Add-Type -AssemblyName System.Drawing

function Optimize-Jpeg($filePath, $maxWidth, $quality = 82) {
    if (-not (Test-Path $filePath)) { return }
    try {
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $ms = [System.IO.MemoryStream]::new($bytes)
        $img = [System.Drawing.Image]::FromStream($ms)

        $origW = $img.Width
        $origH = $img.Height
        $newW = $origW
        $newH = $origH

        if ($maxWidth -gt 0 -and $origW -gt $maxWidth) {
            $newW = $maxWidth
            $newH = [int][Math]::Round($origH * ($maxWidth / $origW))
        }

        $destBmp = [System.Drawing.Bitmap]::new($newW, $newH)
        $g = [System.Drawing.Graphics]::FromImage($destBmp)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.DrawImage($img, 0, 0, $newW, $newH)
        $g.Dispose()
        $img.Dispose()
        $ms.Dispose()

        $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
        $encoderParams = [System.Drawing.Imaging.EncoderParameters]::new(1)
        $encoderParams.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)

        $destBmp.Save($filePath, $jpegCodec, $encoderParams)
        $destBmp.Dispose()
        $encoderParams.Dispose()
    } catch {
        Write-Warning "Failed to optimize $filePath : $_"
    }
}

function Optimize-Png($filePath, $maxWidth) {
    if (-not (Test-Path $filePath)) { return }
    try {
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $ms = [System.IO.MemoryStream]::new($bytes)
        $img = [System.Drawing.Image]::FromStream($ms)

        $origW = $img.Width
        $origH = $img.Height
        $newW = $origW
        $newH = $origH

        if ($maxWidth -gt 0 -and $origW -gt $maxWidth) {
            $newW = $maxWidth
            $newH = [int][Math]::Round($origH * ($maxWidth / $origW))
        }

        $destBmp = [System.Drawing.Bitmap]::new($newW, $newH)
        $g = [System.Drawing.Graphics]::FromImage($destBmp)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.DrawImage($img, 0, 0, $newW, $newH)
        $g.Dispose()
        $img.Dispose()
        $ms.Dispose()

        $pngCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/png' }
        $destBmp.Save($filePath, $pngCodec, $null)
        $destBmp.Dispose()
    } catch {
        Write-Warning "Failed to optimize $filePath : $_"
    }
}

# 1. Rename files with spaces in public/img/public/public and public/img/plants/plants
$dirs = @('public/img/public/public', 'public/img/plants/plants')
foreach ($d in $dirs) {
    Get-ChildItem $d | Where-Object { $_.Name -match '\s' } | ForEach-Object {
        $newName = $_.Name -replace '\s+', '-'
        Write-Host "Renaming $($_.Name) -> $newName in $d"
        Rename-Item -Path $_.FullName -NewName $newName
    }
}

# 2. Optimize hero.jpg (max 1920px, Q=80)
Optimize-Jpeg "public/img/hero.jpg" 1920 80

# 3. Optimize banner2.jpg and hero2.jpg (max 1200px, Q=82)
Optimize-Jpeg "public/img/banner2.jpg" 1200 82
Optimize-Jpeg "public/img/hero2.jpg" 1200 82

# 4. Optimize logo.png (max 400px width)
Optimize-Png "public/img/logo.png" 400

# 5. Optimize about images (max 800px width, Q=80)
1..4 | ForEach-Object {
    Optimize-Jpeg "public/img/about$_.jpg" 800 80
}
Optimize-Jpeg "public/img/about.jpg" 800 80

# 6. Optimize plant images in both folders (max 600px width, Q=80)
foreach ($d in $dirs) {
    Get-ChildItem $d -Filter "*.jpeg" | ForEach-Object {
        Optimize-Jpeg $_.FullName 600 80
    }
}

Write-Host "Optimization finished successfully!"
