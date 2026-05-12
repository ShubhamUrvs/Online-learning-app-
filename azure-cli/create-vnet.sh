#!/bin/bash
# create-vnet.sh

RESOURCE_GROUP="AzureLearn-RG"
VNET_NAME="AzureLearn-VNet"
SUBNET_FRONTEND="FrontendSubnet"
SUBNET_BACKEND="BackendSubnet"
SUBNET_DB="DatabaseSubnet"
LOCATION="eastus"

echo "Creating VNet and Subnets..."

# Create VNet
az network vnet create \
  --name $VNET_NAME \
  --resource-group $RESOURCE_GROUP \
  --location $LOCATION \
  --address-prefix 10.0.0.0/16 \
  --subnet-name $SUBNET_FRONTEND \
  --subnet-prefix 10.0.1.0/24

# Create Backend Subnet
az network vnet subnet create \
  --resource-group $RESOURCE_GROUP \
  --vnet-name $VNET_NAME \
  --name $SUBNET_BACKEND \
  --address-prefixes 10.0.2.0/24

# Create Database Subnet
az network vnet subnet create \
  --resource-group $RESOURCE_GROUP \
  --vnet-name $VNET_NAME \
  --name $SUBNET_DB \
  --address-prefixes 10.0.3.0/24

echo "VNet setup complete."