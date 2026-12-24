# Cierra solo el Edge oculto que abrió el generador, reconocido por su carpeta temporal
param([Parameter(Mandatory)][string]$Perfil)
if($Perfil.Length -lt 12){exit 1}
Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like '*--headless*' -and $_.CommandLine -like "*$Perfil*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -Confirm:$false -ErrorAction SilentlyContinue }
