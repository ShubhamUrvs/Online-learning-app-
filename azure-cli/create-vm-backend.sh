#!/bin/bash
# create-vm-backend.sh

RESOURCE_GROUP="AzureLearn-RG"
VM_NAME="AzureLearn-Backend-VM"
VNET_NAME="AzureLearn-VNet"
SUBNET_NAME="BackendSubnet"
NSG_NAME="BackendNSG"
LOCATION="eastus"
IMAGE="Ubuntu2204"
SIZE="Standard_B1s" # Economical for student subscription

echo "Creating Backend VM: $VM_NAME..."

az vm create \
  --resource-group $RESOURCE_GROUP \
  --name $VM_NAME \
  --location $LOCATION \
  --image $IMAGE \
  --size $SIZE \
  --vnet-name $VNET_NAME \
  --subnet $SUBNET_NAME \
  --nsg $NSG_NAME \
  --admin-username azureuser \
  --generate-ssh-keys \
  --public-ip-address-dns-name azurelearn-api \
  --output json

echo "Backend VM created successfully."