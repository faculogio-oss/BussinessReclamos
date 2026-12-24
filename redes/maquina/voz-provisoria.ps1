# Voz de prueba de Windows, para medir tiempos antes de grabar. Uso: voz-provisoria.ps1 seguro-banco
param([string]$Nombre)
$ErrorActionPreference='Stop'; Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]
[void][Windows.Storage.Streams.DataReader,Windows.Storage.Streams,ContentType=WindowsRuntime]
$as=([System.WindowsRuntimeSystemExtensions].GetMethods()|Where-Object{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'})[0]
function Wait-Op($op,$tipo){$t=$as.MakeGenericMethod($tipo).Invoke($null,@($op));$t.Wait();$t.Result}
$s=New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$s.Voice=[Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices|Where-Object{$_.DisplayName -like '*Raul*'}|Select-Object -First 1
$s.Options.SpeakingRate=1.12
$g=[IO.File]::ReadAllText("$PSScriptRoot\guiones\$Nombre.json",[Text.Encoding]::UTF8)|ConvertFrom-Json
$dir="$PSScriptRoot\voces\$Nombre"; New-Item -ItemType Directory -Force $dir|Out-Null; $i=0
foreach($e in $g.escenas){ if(-not $e.voz){continue}; $i++
  $st=Wait-Op ($s.SynthesizeTextToStreamAsync($e.voz)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
  $r=New-Object Windows.Storage.Streams.DataReader($st.GetInputStreamAt(0)); [void](Wait-Op ($r.LoadAsync([uint32]$st.Size)) ([uint32]))
  $b=New-Object byte[] $st.Size; $r.ReadBytes($b); [IO.File]::WriteAllBytes("$dir\$i.wav",$b) }
"$i partes"
