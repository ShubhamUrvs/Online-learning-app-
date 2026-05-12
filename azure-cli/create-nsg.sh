#!/bin/bash
# create-nsg.sh

RESOURCE_GROUP="AzureLearn-RG"
LOCATION="eastus"

echo "Creating Network Security Groups..."

# Frontend NSG (Allow 80, 443, 3000, 22)
az network nsg create --resource-group $RESOURCE_GROUP --name FrontendNSG --location $LOCATION

az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name FrontendNSG --name AllowSSH --priority 100 --destination-port-ranges 22 --access Allow --protocol Tcp
az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name FrontendNSG --name AllowHTTP --priority 200 --destination-port-ranges 80 --access Allow --protocol Tcp
az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name FrontendNSG --name AllowNextJS --priority 300 --destination-port-ranges 3000 --access Allow --protocol Tcp

# Backend NSG (Allow 5000, 22)
az network nsg create --resource-group $RESOURCE_GROUP --name BackendNSG --location $LOCATION

az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name BackendNSG --name AllowSSH --priority 100 --destination-port-ranges 22 --access Allow --protocol Tcp
az network nsg rule create --resource-group $RESOURCE_GROUP --nsg-name BackendNSG --name AllowExpress --priority 200 --destination-port-ranges 5000 --access Allow --protocol Tcp

echo "NSG setup complete."