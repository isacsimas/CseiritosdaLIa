@echo off
chcp 65001 >nul
echo ===================================================
echo   Caseiritos da Lia - Gerar pasta pronta p/ Netlify
echo ===================================================
echo.
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
  echo [ERRO] Node.js nao encontrado no computador.
  echo Instale em https://nodejs.org ou publique via GitHub na Netlify.
  pause
  exit /b 1
)
echo [1/2] Instalando dependencias...
call npm install
if %ERRORLEVEL% NEQ 0 (
  echo [ERRO] Falha ao instalar dependencias.
  pause
  exit /b 1
)
echo [2/2] Gerando pasta dist e arquivo site-pronto-netlify.zip...
call npm run build
if %ERRORLEVEL% NEQ 0 (
  echo [ERRO] Falha ao compilar o site.
  pause
  exit /b 1
)
echo.
echo [PRONTO!] Arraste o arquivo "site-pronto-netlify.zip" ou a pasta "dist" para app.netlify.com/drop
explorer "%~dp0dist"
pause
