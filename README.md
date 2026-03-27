# Azure Microservices Lab 🚀

## Backend
cd gateway
npm install
node server.js

## Frontend
cd frontend
npm install
npm start

## Build Frontend
npm run build

## Docker
docker build -t <acr-name>.azurecr.io/gateway:v1 ./gateway
docker push <acr-name>.azurecr.io/gateway:v1
