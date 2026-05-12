# AzureLearn - Enterprise Cloud-Native LMS (Full-Stack)

AzureLearn is an enterprise-grade cloud-native Learning Management System (LMS) built with Next.js 14, Node.js + Express, Prisma ORM, and PostgreSQL. It is optimized for Microsoft Azure deployment.

## 🚀 Key Features

- **Full-Stack SaaS Architecture**: Next.js frontend, Express backend, and PostgreSQL database.
- **Enterprise Authentication**: JWT-based auth with Role-Based Access Control (RBAC).
- **Course System**: Lessons, video/PDF support, and real-time progress tracking.
- **Certificates**: Automatic certificate generation upon course completion.
- **Azure Integration**: Dedicated Cloud Architecture visualization and CLI deployment scripts.

## 📁 Folder Structure

- `/frontend`: Next.js 14 application with Tailwind, Zustand, and Framer Motion.
- `/backend`: Express.js API with Prisma ORM and JWT security.
- `/azure-cli`: Azure CLI deployment scripts and provisioning guides.
- `/assets`: Sample PDFs and course materials.

## ☁️ Manual Azure Deployment Guide

Since student subscriptions often have strict regional and SKU (Virtual Machine size) policies, follow these steps to deploy manually using the Azure CLI.

### 1. Identify Allowed Regions
Run this to see which regions your subscription allows:
```bash
az account list-locations --query "[?metadata.regionType=='Physical'].name" -o table
```

### 2. Create Resource Group
```bash
az group create --name AzureLearn-RG --location <YOUR_ALLOWED_REGION>
```

### 3. Create Infrastructure via Script
We have provided a comprehensive PowerShell script. Update the `$LOCATION` variable in `azure-cli/deploy.ps1` to your allowed region (e.g., `centralindia` or `eastus`) and run:
```powershell
cd azure-cli
./deploy.ps1
```

### 4. Setup Backend VM
1. SSH into your Backend VM.
2. Run the provisioning script to install Node.js and PM2:
   ```bash
   curl -sL https://raw.githubusercontent.com/your-repo/azure-cli/provision-vm.sh | bash
   ```
3. Clone the repo, setup `.env`, and start with PM2:
   ```bash
   pm2 start server.js --name azure-learn-api
   ```

### 5. Setup Frontend VM
1. SSH into your Frontend VM.
2. Install Node.js using the same `provision-vm.sh`.
3. Clone the repo, build the Next.js app, and start:
   ```bash
   npm run build
   pm2 start npm --name "azure-learn-app" -- start
   ```

## 🛠 Local Development

### Backend
```bash
cd backend
npm install
# Update .env with your local PostgreSQL URL
npx prisma migrate dev
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

*Project developed by Gemini CLI.*
