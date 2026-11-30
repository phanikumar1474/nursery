$url = "https://hung-hypothesis-privileges-techno.trycloudflare.com"
$files = Get-ChildItem public/img/public/public -Filter *.jpeg | Select-Object -ExpandProperty Name
$results = @()
foreach ($f in $files) {
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    $code = curl.exe -s -o /dev/null -w "%{http_code}" "$url/img/public/public/$f"
    $sw.Stop()
    $results += [PSCustomObject]@{
        File = $f
        HTTP = $code
        TimeMs = $sw.ElapsedMilliseconds
    }
}
$results | Format-Table -AutoSize
