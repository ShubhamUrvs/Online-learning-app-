#!/bin/bash
# provision-vm.sh
# This script should be run on the VM to install Node.js and PM2

echo "Updating system..."
sudo apt-get update -y

echo "Installing Node.js 18..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

echo "Installing PM2 globaly..."
sudo npm install -g pm2

echo "Installing Git..."
sudo apt-get install -y git

node -v
npm -v
pm2 -v

echo "VM Provisioning complete."