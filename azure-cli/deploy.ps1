# deploy.ps1
# Full Azure Deployment Script for AzureLearn

$RESOURCE_GROUP = "AzureLearn-RG"
$LOCATION = "koreacentral"
$VNET_NAME = "AzureLearn-VNet"
$STORAGE_ACCOUNT_NAME = "azurelearnstg" + (Get-Random -Maximum 10000)
$DB_SERVER_NAME = "azurelearn-pg-server-" + (Get-Random -Maximum 10000)

Write-Host "1. Creating Resource Group..." -ForegroundColor Cyan
az group create --name $RESOURCE_GROUP --location $LOCATION

Write-Host "2. Creating VNet and Subnets..." -ForegroundColor Cyan
az network vnet create --name $VNET_NAME --resource-group $RESOURCE_GROUP --location $LOCATION --address-prefix 10.0.0.0/16 --subnet-name FrontendSubnet --subnet-prefix 10.0.1.0/24
az network vnet subnet create --resource-group $RESOURCE_GROUP --vnet-name $VNET_NAME --name BackendSubnet --address-prefixes 10.0.2.0/24
az network vnet subnet create --resource-group $RESOURCE_GROUP --vnet-name $VNET_NAME --name DatabaseSubnet --address-prefixes 10.0.3.0/24

Write-Host "3. Creating NSGs..." -ForegroundColor Cyan
az network nsg create --resource-group $RESOURCE_GROUP --name FrontendNSG --location $LOCATION
az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name FrontendNSG --name AllowSSH --priority 100 --destination-port-ranges 22 --access Allow --protocol Tcp
az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name FrontendNSG --name AllowHTTP --priority 200 --destination-port-ranges 80 --access Allow --protocol Tcp
az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name FrontendNSG --name AllowNextJS --priority 300 --destination-port-ranges 3000 --access Allow --protocol Tcp

az network nsg create --resource-group $RESOURCE_GROUP --name BackendNSG --location $LOCATION
az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name BackendNSG --name AllowSSH --priority 100 --destination-port-ranges 22 --access Allow --protocol Tcp
az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name BackendNSG --name AllowExpress --priority 200 --destination-port-ranges 5000 --access Allow --protocol Tcp

Write-Host "4. Creating Storage Account..." -ForegroundColor Cyan
az storage account create --name $STORAGE_ACCOUNT_NAME --resource-group $RESOURCE_GROUP --location $LOCATION --sku Standard_LRS
az storage container create --account-name $STORAGE_ACCOUNT_NAME --name pdfs --public-access blob
az storage container create --account-name $STORAGE_ACCOUNT_NAME --name thumbnails --public-access blob

Write-Host "5. Creating PostgreSQL Flexible Server..." -ForegroundColor Cyan
az postgres flexible-server create --resource-group $RESOURCE_GROUP --name $DB_SERVER_NAME --location $LOCATION --admin-user dbadmin --admin-password "P@ssw0rd1234!" --sku-name Standard_B1ms --tier Burstable --public-access 0.0.0.0 --database-name azurelearndb

Write-Host "6. Creating Backend VM..." -ForegroundColor Cyan
az vm create --resource-group $RESOURCE_GROUP --name AzureLearn-Backend-VM --location $LOCATION --image Ubuntu2204 --size Standard_B2s --vnet-name $VNET_NAME --subnet BackendSubnet --nsg BackendNSG --admin-username azureuser --generate-ssh-keys --public-ip-address-dns-name azurelearn-api

Write-Host "7. Creating Frontend VM..." -ForegroundColor Cyan
az vm create --resource-group $RESOURCE_GROUP --name AzureLearn-Frontend-VM --location $LOCATION --image Ubuntu2204 --size Standard_B2s --vnet-name $VNET_NAME --subnet FrontendSubnet --nsg FrontendNSG --admin-username azureuser --generate-ssh-keys --public-ip-address-dns-name azurelearn-app

Write-Host "Deployment Complete!" -ForegroundColor Green
Write-Host "Database Host: $DB_SERVER_NAME.postgres.database.azure.com"
Write-Host "Storage Account: $STORAGE_ACCOUNT_NAME"
