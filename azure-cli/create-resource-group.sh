#!/bin/bash
# create-resource-group.sh

# Variables
RESOURCE_GROUP="AzureLearn-RG"
LOCATION="eastus"

echo "Creating Resource Group: $RESOURCE_GROUP in $LOCATION..."
az group create --name $RESOURCE_GROUP --location $LOCATION

echo "Resource Group created successfully."