# 🚀 AI Resume Builder

An AI-powered Resume Builder that helps users create professional, ATS-friendly resumes with customizable templates, AI-generated content, resume scoring, and PDF export capabilities.

![React](https://img.shields.io/badge/React-Frontend-blue)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange)
![AI Powered](https://img.shields.io/badge/AI-Powered-purple)

---

## 📌 Overview

AI Resume Builder is a full-stack web application designed to simplify the resume creation process. Users can build professional resumes using customizable templates, generate AI-assisted content, analyze ATS compatibility, and export resumes as PDF documents.

The platform provides an intuitive interface for creating, editing, managing, and sharing resumes while leveraging AI to improve resume quality and job-readiness.

---

## ✨ Features

### 👤 User Authentication
- Secure Registration & Login
- JWT-based Authentication
- Protected Routes
- User Session Management

### 📄 Resume Management
- Create Multiple Resumes
- Edit Existing Resumes
- Save Resume Data
- Delete Resumes
- Resume History Management

### 🎨 Resume Customization
- Multiple Resume Templates
- Dynamic Theme Color Selection
- Real-Time Resume Preview
- Professional Layouts

### 🤖 AI-Powered Features
- AI Professional Summary Generation
- AI Content Assistance
- Resume Content Enhancement
- Smart Suggestions

### 📊 ATS Score Analysis
- ATS Compatibility Score
- Resume Quality Evaluation
- Missing Section Detection
- Improvement Recommendations

### 🔗 Resume Sharing
- Public / Private Resume Visibility
- Shareable Resume Links
- Online Resume Viewing

### 📥 Export Features
- Resume Download as PDF
- Print-Friendly Format

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Redux Toolkit
- React Router DOM
- Tailwind CSS
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- JWT Authentication
- Bcrypt

### Database
- MongoDB Atlas
- Mongoose

### AI Integration
- Google Gemini API
- OpenAI Compatible SDK

### Deployment
- Vercel
- MongoDB Atlas

---

## 🏗️ System Architecture

```text
Frontend (React)
       │
       ▼
Backend API (Node.js + Express)
       │
       ▼
MongoDB Atlas Database
       │
       ▼
AI Service (Gemini API)
```

---

## 📂 Project Structure

```text
AI_RESUME
│
├── CLIENT
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── redux
│   │   ├── configs
│   │   └── assets
│   │
│   └── package.json
│
├── SERVER
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middlewares
│   ├── configs
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/ai-resume-builder.git
```

### Frontend Setup

```bash
cd CLIENT
npm install
npm run dev
```

### Backend Setup

```bash
cd SERVER
npm install
npm run start
```

---

## 🔑 Environment Variables

Create a `.env` file inside the SERVER folder.

```env
JWT_SECRET=your_secret_key

MONGODB_URI=your_mongodb_connection_string

OPENAI_API_KEY=your_api_key

OPENAI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/

OPENAI_MODEL=gemini-3-flash-preview
```

---

## 📸 Key Modules

### Authentication Module
Handles secure user registration, login, and authorization.

### Resume Builder Module
Allows users to create and customize resumes dynamically.

### AI Assistance Module
Generates professional summaries and enhances resume content.

### ATS Score Module
Evaluates resumes and provides optimization suggestions.

### Resume Preview Module
Displays a live preview of resume changes.

### PDF Export Module
Allows downloading resumes in PDF format.

---

## 🎯 Future Enhancements

- AI Interview Question Generator
- Job Recommendation System
- LinkedIn Profile Import
- Resume Grammar Checker
- Advanced ATS Analysis
- Resume Version Tracking

---

## 👨‍💻 Author

**Suhanee Sahoo**

Final Year B.Tech Project

AI Resume Builder – An Intelligent Resume Creation and Optimization Platform

---

## ⭐ Why This Project?

This project combines Full-Stack Development, AI Integration, Authentication, Database Management, Resume Analytics, and Modern UI Design into a single real-world application that helps users create professional and ATS-optimized resumes efficiently.