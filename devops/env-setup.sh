#!/bin/bash

echo "Downloading and installing the NodeSource installation script"
#curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

\. "$HOME/.nvm/nvm.sh"

nvm install 22

#echo "Installing nodejs and npm(Package contains both node and npm binaries)"
#sudo apt install -y nodejs...

echo "Installed versions of node and npm"
node --version
npm --version

echo "Installing development tools for npm addon compilation"
sudo apt install build-essential

sudo apt install -y xvfb
sudo apt install -y firefox
ps -ef | grep xvfb

echo "environment setup completed"