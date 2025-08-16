# KANBANTASK FRONTEND APP

A Frontend application built with **React**, **Typescript**, **Tailwindcss** for creating and managing Boards and Tasks(with subtasks). This front-end is connected to a **RESTfull API** application on this repo: https://github.com/zetmosoma10/kanbantask-api

## Table of content

- [Features]('#features')
- [Tech Stack]('#tech-stack')
- [Installation]('#installation')
- [Environment Variables]('#environment-variables')
- [API Integration]('#api-integration')

## Features

- User Login and Registration
- User Forgot and Reset Password
- User upload profile image (cloudinary)
- User perform CRUD operations on Boards, Columns, Tasks(with subtasks)
- Light and Dark Mode

## Tech Stack

- **React + Typescript** - UI & Static typing
- **React Router** - routing and navigation
- **Tailwindcss** - styling
- **Tanstack Query** - data fetching and management
- **Axios** - api requests
- **zustand** - global state management
- **zod** - form validation
- **React-hook-form** - handling form data

## Getting started

### Clone the repository

```bash
git clone https://github.com/zetmosoma10/kanbantask-client.git
cd kanbantask-client
```

### Installation

```bash
# install dependencies
npm install
```

### Environment Variables

- VITE_BASE_URL=http://localhost:3000/api
- (change URL to your deployed URL if needed)

### Start development server

```bash
npm run dev
```

This app will run at: http://localhost:5173 (or whichever port Vite give you)

## API Integration

This Frontend App communicates with Kanbantask API available here: https://github.com/zetmosoma10/kanbantask-api
Make sure the api server is running and the .env file has the correct VITE_BASE_URL.
