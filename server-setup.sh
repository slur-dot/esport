#!/bin/bash

# Server setup script for Hostinger VPS
# Run this script on the server after uploading files

echo "🔧 Setting up Hostinger server for esports platform..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Update system
print_status "Updating system packages..."
apt update && apt upgrade -y

# Install Node.js 20
print_status "Installing Node.js 20..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Verify Node.js installation
node_version=$(node --version)
npm_version=$(npm --version)
print_status "Node.js version: $node_version"
print_status "NPM version: $npm_version"

# Install PM2 and pnpm for process management & workspace installs
print_status "Installing PM2 and pnpm..."
npm install -g pm2 pnpm

# Install Nginx and unzip
print_status "Installing Nginx and unzip..."
apt install -y nginx unzip

# Create project directory
print_status "Creating project directory..."
mkdir -p /var/www/esports-platform
mkdir -p /var/www/esports-platform/logs

# Set proper permissions
print_status "Setting permissions..."
chown -R www-data:www-data /var/www/esports-platform
chmod -R 755 /var/www/esports-platform

# Configure Nginx
print_status "Configuring Nginx..."
cat > /etc/nginx/sites-available/esports-platform << 'EOF'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    
    server_name _;

    # Frontend (Next.js)
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static files caching
    location /_next/static/ {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, immutable, max-age=31536000";
    }

    # Error and access logs
    error_log /var/log/nginx/esports_error.log;
    access_log /var/log/nginx/esports_access.log;
}
EOF

# Remove default Nginx site and enable our site
rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/esports-platform /etc/nginx/sites-enabled/

# Test Nginx configuration
print_status "Testing Nginx configuration..."
nginx -t

if [ $? -eq 0 ]; then
    print_status "Nginx configuration is valid"
    systemctl reload nginx
    systemctl enable nginx
    systemctl start nginx
else
    print_error "Nginx configuration test failed!"
    exit 1
fi

# Configure UFW firewall
print_status "Configuring firewall..."
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw allow 3000
ufw allow 5000
echo "y" | ufw enable

# Setup log rotation for PM2
print_status "Setting up log rotation..."
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 30
pm2 set pm2-logrotate:compress true

print_status "Server setup completed! ✅"
print_status "You can now deploy your application files to /var/www/esports-platform"

echo ""
print_warning "Next steps:"
echo "1. Upload your application files to /var/www/esports-platform"
echo "2. Install dependencies: cd /var/www/esports-platform && npm install"
echo "3. Install backend dependencies: cd backend && npm install"
echo "4. Start services with PM2: pm2 start ecosystem.config.js"
echo "5. Save PM2 configuration: pm2 save && pm2 startup" 