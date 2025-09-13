# PowerShell script to fix git push issue with large file
cd "C:\Users\sachi\OneDrive\Desktop\Raksha\raksha"

# Remove the large video file
if (Test-Path "public\videos\background video.mp4") {
    Remove-Item "public\videos\background video.mp4" -Force
    Write-Host "Removed large video file"
}

# Add all changes
git add .

# Commit the changes
git commit -m "Remove large video file to comply with GitHub limits"

# Push to GitHub
git push -u origin master
