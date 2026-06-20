@echo off
cd /d "%~dp0"
call npm test -- tests/ecommerce-checkout.spec.ts --headed
pause
