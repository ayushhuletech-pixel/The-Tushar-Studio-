$ErrorActionPreference = "Stop"

$content = [System.IO.File]::ReadAllText("c:\Users\AYUSH HULE\TDS\index.html")

if (-not $content.Contains("loading=`"lazy`"")) {
    $content = $content.Replace("class=`"img-placeholder`"", "class=`"img-placeholder`" loading=`"lazy`"")
    [System.IO.File]::WriteAllText("c:\Users\AYUSH HULE\TDS\index.html", $content, [System.Text.Encoding]::UTF8)
    Write-Host "Lazy loading added"
} else {
    Write-Host "Lazy loading already present"
}
