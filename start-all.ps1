# Install dependencies and start API Gateway
Write-Host "Starting API Gateway..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd api-gateway; npm install; npm run dev"

# Install dependencies and start Product Service
Write-Host "Starting Product Service..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd services/product-service; npm install; npm run dev"

# Install dependencies and start Cart Service
Write-Host "Starting Cart Service..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd services/cart-service; npm install; npm run dev"

# Install dependencies and start Order Service
Write-Host "Starting Order Service..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd services/order-service; npm install; npm run dev"

# Install dependencies and start Payment Service
Write-Host "Starting Payment Service..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd services/payment-service; npm install; npm run dev"

Write-Host "All services are starting up in separate windows!" -ForegroundColor Cyan
