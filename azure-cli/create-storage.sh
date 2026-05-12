#!/bin/bash
# create-storage.sh

RESOURCE_GROUP="AzureLearn-RG"
STORAGE_ACCOUNT_NAME="azurelearnstg$RANDOM"
LOCATION="eastus"

echo "Creating Azure Storage Account..."

az storage account create \
  --name $STORAGE_ACCOUNT_NAME \
  --resource-group $RESOURCE_GROUP \
  --location $LOCATION \
  --sku Standard_LRS \
  --encryption-services blob

echo "Creating Containers..."

az storage container create --account-name $STORAGE_ACCOUNT_NAME --name pdfs --public-access blob
az storage container create --account-name $STORAGE_ACCOUNT_NAME --name thumbnails --public-access blob
az storage container create --account-name $STORAGE_ACCOUNT_NAME --name certificates --public-access blob
az storage container create --account-name $STORAGE_ACCOUNT_NAME --name profiles --public-access blob

echo "Storage setup complete. Account Name: $STORAGE_ACCOUNT_NAME"