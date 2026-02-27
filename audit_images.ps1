$images = Get-ChildItem -Path "assets/img" -Include *.png, *.jpg, *.svg -File
$htmlFiles = Get-ChildItem -Path "." -Filter *.html -File

foreach ($img in $images) {
    $count = 0
    $pattern = "assets/img/" + $img.Name
    foreach ($html in $htmlFiles) {
        $content = Get-Content $html.FullName -Raw
        if ($content -like "*$pattern*") {
            $count++
        }
    }
    Write-Output "$($img.Name): $count"
}
