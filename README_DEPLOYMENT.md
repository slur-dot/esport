# Production Deployment Guide (Zip-based)

This repository includes scripts to build a deployment zip suitable for uploading to a server and starting via PM2 + Nginx.

## 1) Build the deployment zip

On your local machine (project root):

```
# optional: use pnpm
corepack enable || true
corepack prepare pnpm@9 --activate || true

# build and package
./deploy.sh
```

This creates `deployment.zip` in the project root.

## 2) Upload to server and install prerequisites

```
scp deployment.zip root@YOUR_SERVER:/root/
ssh root@YOUR_SERVER
apt update && apt upgrade -y
apt install -y curl unzip nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
npm i -g pm2 pnpm
```

## 3) Unpack and set envs

```
mkdir -p /var/www/esports-platform
mv /root/deployment.zip /var/www/esports-platform/
cd /var/www/esports-platform
unzip -o deployment.zip

# Create env files
nano .env             # backend runtime
nano .env.production  # next.js runtime
```

See `env.production.example` for guidance.

## 4) Nginx reverse proxy

```
cat > /etc/nginx/sites-available/esports-platform << 'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }

    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }

    location /_next/static/ {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, immutable, max-age=31536000";
    }
}
EOF

ln -sf /etc/nginx/sites-available/esports-platform /etc/nginx/sites-enabled/esports-platform
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
```

## 5) Start services via PM2

```
cd /var/www/esports-platform
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

Check logs with:

```
pm2 logs esports-backend --lines 200
pm2 logs esports-frontend --lines 200
```

## 6) HTTPS (optional)

```
apt-get install -y certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com --redirect --non-interactive --agree-tos -m you@example.com
```

Keep secrets on the server only. Rotate any secrets that were shared publicly.

