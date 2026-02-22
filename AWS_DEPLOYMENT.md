# AWS EC2 Amazon Linux + Docker Deployment

## Single Command Deployment! 🚀

### Step 1: Launch EC2 Instance

1. AWS Console → EC2 → Launch Instance
2. Choose **Amazon Linux 2023** (Free tier)
3. Instance type: **t2.micro** (Free tier)
4. Create key pair → Download `.pem` file
5. Security Group: Allow ports **22**, **80**, **3000**
6. Launch Instance

### Step 2: Connect to EC2

```bash
ssh -i "your-key.pem" ec2-user@your-ec2-public-ip
```

### Step 3: Install Docker (One-time setup)

```bash
# Update system
sudo yum update -y

# Install Docker
sudo yum install -y docker

# Start Docker
sudo systemctl start docker
sudo systemctl enable docker

# Add user to docker group
sudo usermod -a -G docker ec2-user

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Logout and login again
exit
```

### Step 4: Upload Project

**Option A - Using Git:**
```bash
ssh -i "your-key.pem" ec2-user@your-ec2-ip
git clone YOUR_GITHUB_REPO_URL
cd s.t.-waykar-fancy-saree
```

**Option B - Using SCP:**
```bash
scp -i "your-key.pem" -r "C:\Users\Mahesh\Downloads\s.t.-waykar-fancy-saree" ec2-user@your-ec2-ip:~/
```

### Step 5: Run with Single Command! 🎯

```bash
cd ~/s.t.-waykar-fancy-saree
docker-compose up -d --build
```

**That's it! Website is live!** 🎉

### Access Website:
```
http://YOUR-EC2-PUBLIC-IP:3000
```

---

## Useful Docker Commands

```bash
# View running containers
docker ps

# View logs
docker-compose logs -f

# Stop application
docker-compose down

# Restart application
docker-compose restart

# Rebuild and restart
docker-compose up -d --build

# View container stats
docker stats
```

## Update Code

```bash
cd ~/s.t.-waykar-fancy-saree
git pull  # if using Git
docker-compose up -d --build
```

## What's Included:

✅ Complete Node.js app
✅ Database (database.db) - Auto persists
✅ All images (img/ folder) - Auto served
✅ All products with jewelry
✅ Auto-restart on crash
✅ Production optimized

## Cost: 100% FREE

- EC2 t2.micro: 750 hours/month
- 30 GB storage
- 15 GB data transfer

## Troubleshooting

```bash
# Check if Docker is running
sudo systemctl status docker

# Check container logs
docker-compose logs

# Restart Docker
sudo systemctl restart docker

# Remove all containers and rebuild
docker-compose down
docker system prune -a
docker-compose up -d --build
```

---

## Quick Setup Script (Copy-Paste)

```bash
# Run this on EC2 after uploading project
cd ~/s.t.-waykar-fancy-saree && docker-compose up -d --build && docker-compose logs -f
```

**Share with client:** `http://YOUR-EC2-IP:3000`
