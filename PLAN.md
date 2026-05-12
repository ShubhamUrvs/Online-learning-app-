# AzureLearn: Cloud-Native Learning Management System (LMS) - Comprehensive Design Document

## 1. Overview
AzureLearn is an enterprise-grade cloud-native Learning Management System (LMS). It will be developed with a modern tech stack (Node.js + Express, Next.js, Zustand) and deployed using Microsoft Azure cloud principles. The application supports three primary roles: Student, Instructor, and Admin. It features a modern, premium UI/UX designed with Tailwind CSS, Framer Motion, and ShadCN UI.

## 2. Technology Stack
- **Frontend:** Next.js, Tailwind CSS, Framer Motion, ShadCN UI, Lucide Icons, React Query, Zustand
- **Backend:** Node.js + Express, JWT for Authentication, Sequelize (or PG library) for PostgreSQL access
- **Database:** PostgreSQL
- **Cloud/Deployment:** Azure CLI Scripts for creating VMs, VNets, Blob Storage, and PostgreSQL server.

## 3. Directory Structure
```
D:\projects\azurelearn\
├── frontend/             # Next.js Application
├── backend/              # Node.js + Express REST API
├── azure-cli/            # Deployment and infrastructure scripts
├── docs/                 # Application documentation
├── assets/               # Demo PDFs, UI assets
│   └── demo-pdfs/
└── README.md
```

## 4. Application Modules & Architecture

### 4.1 Authentication System
- **Pages:** Split-screen Login, Register, Forgot Password.
- **Features:** 
  - JWT generation and verification.
  - Role selection (Student, Instructor, Admin).
  - Secure password hashing (Bcrypt).
  - UI: Glassmorphism login card, modern typography, social login buttons placeholder, animations.

### 4.2 Landing Page
- **Sections:** Hero section (animated buttons, floating cards), Course categories (Cloud Computing, AI, DevOps, etc.), Trending Courses, Statistics, Testimonials, Pricing, FAQ.
- **Design:** Animated gradient background, Framer Motion transitions.

### 4.3 Course System
- **Demo Data:** 8 dummy courses (Azure Fundamentals, React Masterclass, DevOps, etc.).
- **Content:** Title, Description, Thumbnail, Instructor, Progress %, Video placeholders, PDF materials.
- **Course Viewer Page:**
  - Left Sidebar: Modules and lessons list.
  - Center: Video player placeholder.
  - Right Sidebar: Progress bar, Resources, Quizzes.

### 4.4 Dashboards (Role-based)
- **Student Dashboard:** Enrolled courses, weekly activity charts, certificates, recommended courses, achievement badges.
- **Instructor Dashboard:** Upload courses/videos/PDFs, student analytics, revenue metrics.
- **Admin Dashboard:** Manage users/courses, platform statistics, cloud infrastructure monitoring UI.

### 4.5 Cloud Infrastructure UI & Storage
- **UI:** A dedicated "Cloud Architecture" page explaining Azure VM, VNet, Blob Storage, NSG, and PostgreSQL structure.
- **Storage System (Simulated Blob Storage):** Storing and retrieving PDFs, thumbnails, and profile images.

## 5. Deployment / Azure CLI Strategy
A directory `azure-cli/` containing Bash scripts for provisioning Azure resources:
- `create-resource-group.sh`
- `create-vnet.sh`
- `create-vm.sh`
- `create-postgres.sh`
- `deploy-frontend.sh`, `deploy-backend.sh`

## 6. Implementation Phases
1. **Phase 1: Setup & Scaffolding:** Initialize Next.js and Node.js projects. Setup Tailwind, ShadCN, Express, and PG connection.
2. **Phase 2: Database & Auth:** Implement User schemas, authentication endpoints, and UI authentication forms.
3. **Phase 3: Landing Page & Global UI:** Build Navbar, Footer, and the animated premium landing page.
4. **Phase 4: Course System & Viewer:** Implement demo courses seeding, course endpoints, and the course viewer page UI with mock PDFs.
5. **Phase 5: Dashboards:** Build out Student, Instructor, and Admin dashboards with charts and analytics UI.
6. **Phase 6: Cloud Architecture Page & Scripts:** Build the Cloud UI and write Azure CLI scripts.
7. **Phase 7: Final Polish:** Review responsiveness, animations, dark mode support, and documentation.

## Next Steps
Once this plan is approved, I will begin Phase 1 (Setup & Scaffolding).
