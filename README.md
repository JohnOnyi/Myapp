# Crypto P2P App

A modern cryptocurrency web application built with Next.js, TypeScript, and Tailwind CSS.

This project demonstrates:
- Frontend web development
- Docker containerization
- CI/CD pipeline automation
- Cloud deployment using Azure Virtual Machine
- GitHub Actions integration

---

# 🚀 Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Docker
- GitHub Actions
- Microsoft Azure
- Git & GitHub

---

# 📂 Project Structure

```text
app/
components/
hooks/
public/
styles/
```

---

# ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Navigate into project folder:

```bash
cd YOUR_REPOSITORY
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Application runs on:

```text
http://localhost:3000
```

---

# 🐳 Docker Setup

Build Docker image:

```bash
docker build -t crypto-app .
```

Run Docker container:

```bash
docker run -d -p 3000:3000 crypto-app
```

---

# 🔄 CI/CD Pipeline

GitHub Actions is used to automate:
- dependency installation
- project build
- deployment process

Pipeline workflow file:

```text
.github/workflows/ci-cd.yml
```

Whenever code is pushed to the `main` branch:
1. GitHub Actions automatically starts
2. Dependencies are installed
3. Project build is executed
4. Application deployment process runs

---

# ☁️ Cloud Deployment

The application is deployed on:
- Microsoft Azure Virtual Machine (Ubuntu Linux)

Deployment technologies:
- Docker
- GitHub Actions
- SSH Deployment

---

# 📸 Deployment Demonstration

The deployment process includes:
- GitHub repository integration
- Automated CI/CD workflow execution
- Docker container deployment
- Live application hosting on Azure VM

---

# 👨‍💻 Author

John Onyebuchi

---

# 📌 Assignment Objective

This project was developed as part of a CI/CD and Cloud Deployment assignment to demonstrate:
- Continuous Integration
- Continuous Deployment
- Docker containerization
- Cloud infrastructure deployment
- DevOps workflow automation