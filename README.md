# Todo App - React & Material-UI

A modern, beautiful todo application built with React and Material-UI, featuring the Happy Hues color palette #17.

## Features

- **Add Todos**: Create new tasks with a clean dialog interface
- **Edit Todos**: Update existing tasks inline
- **Delete Todos**: Remove completed or unwanted tasks
- **Mark Complete**: Toggle task completion with checkboxes
- **Search**: Filter todos by name in real-time
- **Sort**: Organize todos alphabetically or by creation date
- **Responsive Design**: Works seamlessly on desktop and mobile

## Color Palette

This app uses the [Happy Hues Palette #17](https://www.happyhues.co/palettes/17):

- Background: `#fef6e4` (Cream)
- Primary Text: `#001858` (Dark Blue)
- Secondary Text: `#172c66` (Paragraph Blue)
- Accent/Buttons: `#f582ae` (Pink)
- Highlights: `#8bd3dd` (Light Blue)
- Todo Items: `#f3d2c1` (Peach)

## Tech Stack

- **React 18**: Modern React with functional components and hooks
- **Material-UI v5**: Component library for professional UI
- **Emotion**: CSS-in-JS styling solution
- **React Scripts**: Build tooling and development server

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
todo-js/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── TodoItem.js     # Individual todo item component
│   │   └── AddTodoDialog.js # Dialog for adding/editing todos
│   ├── App.js              # Main application component
│   ├── index.js            # Application entry point
│   └── theme.js            # MUI theme with Happy Hues palette
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Improvements Over Original

### Architecture
- Migrated from vanilla JavaScript classes to React functional components
- Implemented React hooks (useState) for state management
- Separated concerns with component-based architecture

### UI/UX
- Modern Material-UI components replace custom CSS
- Floating Action Button (FAB) for adding todos
- Modal dialogs for better user experience
- Icon buttons for intuitive actions
- Responsive layout that works on all devices

### Design
- Applied cohesive Happy Hues color palette
- Smooth transitions and hover effects
- Better visual hierarchy
- Accessibility improvements with MUI components

### Code Quality
- Cleaner, more maintainable code structure
- Eliminated the custom builder pattern
- Modern React patterns and best practices
- Better separation of concerns

## Usage

1. **Add a Todo**: Click the floating `+` button in the bottom-right corner
2. **Complete a Todo**: Click the checkbox next to any todo
3. **Edit a Todo**: Click the edit icon on any todo item
4. **Delete a Todo**: Click the delete icon on any todo item
5. **Search Todos**: Type in the search bar to filter your todos
6. **Sort Todos**: Click the alphabet icon to sort by name, or the calendar icon to sort by date

## License

MIT License - feel free to use this project for learning or personal use.
