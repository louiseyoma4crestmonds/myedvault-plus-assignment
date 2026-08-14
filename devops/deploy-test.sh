#!/bin/bash

echo "Deploying myedvault to test environment"

echo "Navigating into jenkins workspace"
# /var/lib/jenkins/workspace/dev-one-saas-client - /var/lib/jenkins/workspace/dev-two-saas-client - /var/lib/jenkins/workspace/crestlearn-saas-client
cd /var/lib/jenkins/workspace/crestlearn-saas-client

echo "Loading up node version manager"
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

echo "Stopping myedvault process"
# pm2 stop myedvault-devone - pm2 stop myedvault-devtwo - pm2 stop myedvault
pm2 stop myedvault

echo "Deleting myedvault process"
# pm2 delete myedvault-devone - pm2 delete myedvault-devtwo - pm2 delete myedvault
pm2 delete myedvault

echo "Building dev one/two application"
yarn build

echo "Starting myedvault process"
# pm2 start yarn --name "myedvault-devone" -- start <-> pm2 start yarn --name "myedvault-devtwo" -- start <-> <-> pm2 start yarn --name "myedvault" -- start
pm2 start yarn --name "myedvault" -- start

