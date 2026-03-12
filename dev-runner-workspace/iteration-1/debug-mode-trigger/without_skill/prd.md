# PetCare Management System - PRD

## Project Overview
PetCare is a web-based management system for pet care clinics to manage appointments, customer records, and treatment plans.

## Core Features

### 1. Authentication Module
- User login with username and password
- Password validation
- Session management
- Error handling for invalid credentials

### 2. Dashboard/Workspace
- Overview of daily appointments
- Quick access to patient records
- Treatment schedule view

### 3. Patient Management
- Add/Edit patient records
- View patient history
- Treatment tracking

## Tech Stack
- Frontend: Vue 3 + TypeScript
- UI Framework: Element Plus
- State Management: Pinia
- HTTP Client: Axios
- Backend: Node.js + Express

## Project Structure
```
src/
├── views/
│   ├── LoginView.vue       # Login page
│   ├── DashboardView.vue   # Main workspace/dashboard
│   └── ...
├── stores/
│   └── auth.ts             # Authentication state management
├── api/
│   └── auth.ts             # Authentication API calls
├── router/
│   └── index.ts            # Route configuration
└── utils/
    └── request.ts          # Axios wrapper with interceptors
```

## Authentication Flow
1. User enters credentials on login page
2. Frontend validates input format
3. Call backend API `/api/auth/login`
4. On success: Store token, redirect to Dashboard
5. On failure: Show error message (toast/modal), remain on login page

## Known Requirements
- All API errors should be displayed to the user
- Password error should show specific error message
- Invalid credentials should NOT redirect to dashboard
