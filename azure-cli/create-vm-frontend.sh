#!/bin/bash
# create-vm-frontend.sh

RESOURCE_GROUP="AzureLearn-RG"
VM_NAME="AzureLearn-Frontend-VM"
VNET_NAME="AzureLearn-VNet"
SUBNET_NAME="FrontendSubnet"
NSG_NAME="FrontendNSG"
LOCATION="eastus"
IMAGE="Ubuntu2204"
SIZE="Standard_B1s" 

echo "Creating Frontend VM: $VM_NAME..."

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
  --public-ip-address-dns-name azurelearn-app \
  --output json

echo "Frontend VM created successfully."