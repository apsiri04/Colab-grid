# Colab Grid

Colab Grid is a modern task management dashboard built with React and Vite. It helps users organize work across a dashboard, kanban board, analytics view, and calendar view in one place.

## Features

- Dashboard with summary cards for total, completed, pending, and overdue tasks
- Add new tasks with title, description, assignee, due date, and priority
- Kanban board with drag-and-drop task movement between Todo, In Progress, and Done
- Analytics charts for task status and priority distribution
- Calendar view to inspect tasks by selected date
- Local storage persistence so tasks remain available after refresh

## Tech Stack

- React 19
- Vite
- React Calendar
- React Beautiful DnD / Hello Pangea Drag and Drop
- Recharts
- CSS for styling

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Run locally

```bash
npm run dev
```

The app will be available at the local Vite URL shown in the terminal.

### Build for production

```bash
npm run build
```

## Project Structure

- src/components - UI components for dashboard, kanban board, analytics, calendar, and task forms
- src/context - task state management using React context
- src/styles - component-specific CSS files
- src/data - task handling helpers and sample data

## Notes

This project currently uses browser local storage for data persistence and does not include a backend or database.

