#!/bin/bash
# create-postgres.sh

RESOURCE_GROUP="AzureLearn-RG"
SERVER_NAME="azurelearn-pg-server-$RANDOM"
DB_NAME="azurelearndb"
ADMIN_USER="dbadmin"
ADMIN_PASS="P@ssw0rd1234!" # Change in production
LOCATION="eastus"

echo "Creating Azure PostgreSQL Flexible Server..."

az postgres flexible-server create \
  --resource-group $RESOURCE_GROUP \
  --name $SERVER_NAME \
  --location $LOCATION \
  --admin-user $ADMIN_USER \
  --admin-password $ADMIN_PASS \
  --sku-name Standard_B1ms \
  --tier Burstable \
  --public-access 0.0.0.0

echo "Creating Database $DB_NAME..."

az postgres flexible-server db create \
  --resource-group $RESOURCE_GROUP \
  --server-name $SERVER_NAME \
  --database-name $DB_NAME

echo "PostgreSQL setup complete. Connection String:"
echo "Host=$SERVER_NAME.postgres.database.azure.com;Database=$DB_NAME;Username=$ADMIN_USER;Password=$ADMIN_PASS"