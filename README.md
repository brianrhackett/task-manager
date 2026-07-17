# Task Management App

A full-stack task management application designed to help users organize, prioritize, and track tasks through a clean Kanban-style interface.

The application provides a visual workflow for managing tasks with status tracking, priority levels, filtering, and full CRUD functionality.

## Features

* Create, read, update, and delete tasks
* Assign priority levels
* Filter tasks by status and priority
* Modal-based task creation and editing
* Responsive user interface
* Persistent database storage
* API-driven frontend/backend communication

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* JavaScript

### Backend

* Laravel
* PHP
* REST API

### Database

* MySQL

## Application Overview

Each task contains information such as:

* Title
* Description
* Status
* Priority

Users can quickly manage their workload by:

* Adding new tasks
* Updating task details
* Changing task status
* Filtering tasks by priority
* Removing completed or unnecessary tasks

## Data Model

The application uses a simple relational data model.

### Tasks

Stores task information.

Example fields:

| Field       | Description                 |
| ----------- | --------------------------- |
| id          | Unique identifier           |
| title       | Task name                   |
| description | Task details                |
| status      | Current workflow stage      |
| priority    | Task importance             |
| created_at  | Creation timestamp          |
| updated_at  | Last modification timestamp |

## Installation

### Requirements

* PHP 8+
* Composer
* Node.js 20+
* npm
* MySQL

## Backend Setup

Clone the repository:

```bash
git clone https://github.com/brianrhackett/task-manager.git

cd task-manager
```

Install dependencies:

```bash
composer install
```

Create environment file:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

Configure database credentials in `.env`.

Run migrations:

```bash
php artisan migrate
```

Start Laravel:

```bash
php artisan serve
```

## Frontend Setup

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint          | Description        |
| ------ | ----------------- | ------------------ |
| GET    | `/api/tasks`      | Retrieve all tasks |
| POST   | `/api/tasks`      | Create a task      |
| PUT    | `/api/tasks/{id}` | Update a task      |
| DELETE | `/api/tasks/{id}` | Delete a task      |

## Project Structure

```
task-manager/
│
├── app/
│   ├── Models/
│   └── Http/
│
├── database/
│   └── migrations/
│
├── resources/
│   └── js/
│       ├── components/
│       │   ├── TaskCard.jsx
│       │   ├── TaskColumn.jsx
│       │   ├── AddTaskModal.jsx
│       │   └── ConfirmModal.jsx
│       │
│       ├── pages/
│       └── App.jsx
│
├── routes/
│   └── api.php
│
└── public/
```

## Design Decisions

### Component-Based UI

The frontend is organized into reusable React components:

* Task cards handle individual task display
* Columns organize tasks by workflow status
* Modals manage task creation and confirmation flows
* Filters control the visible task collection

### Filtering

Tasks can be filtered using multiple criteria:

* Status
* Priority

Filters are combined so users can quickly narrow down relevant tasks.

## Future Improvements

Possible enhancements:

* Drag-and-drop task movement
* User accounts and authentication
* Due dates and reminders
* Task labels/categories
* Search functionality
* Activity history
* Notifications
* Dark mode

## Purpose

This project was built to demonstrate full-stack application development, including:

* React component architecture
* State management
* REST API integration
* Database-backed CRUD operations
* Responsive UI development
* User-focused interface design

```
```
