import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Box,
  List,
  IconButton,
  InputAdornment,
  Fab,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SortByAlphaIcon from '@mui/icons-material/SortByAlpha';
import DateRangeIcon from '@mui/icons-material/DateRange';
import SearchIcon from '@mui/icons-material/Search';
import TodoItem from './components/TodoItem';
import AddTodoDialog from './components/AddTodoDialog';

function App() {
  const [todos, setTodos] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // Generate unique ID
  const generateId = () => {
    return (Math.random() * Math.random()) / 165421;
  };

  // Add new todo
  const addTodo = (name) => {
    const newTodo = {
      name,
      completed: false,
      id: generateId(),
      date: Date.now(),
    };
    setTodos([...todos, newTodo]);
  };

  // Update existing todo
  const updateTodo = (name) => {
    setTodos(
      todos.map((todo) =>
        todo.id === editingTodo.id
          ? { ...todo, name, date: Date.now() }
          : todo
      )
    );
    setEditingTodo(null);
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Sort by name
  const sortByName = () => {
    const sorted = [...todos].sort((a, b) => a.name.localeCompare(b.name));
    setTodos(sorted);
  };

  // Sort by date
  const sortByDate = () => {
    const sorted = [...todos].sort((a, b) => b.date - a.date);
    setTodos(sorted);
  };

  // Handle edit
  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setDialogOpen(true);
  };

  // Handle dialog save
  const handleDialogSave = (name) => {
    if (editingTodo) {
      updateTodo(name);
    } else {
      addTodo(name);
    }
  };

  // Handle dialog close
  const handleDialogClose = () => {
    setDialogOpen(false);
    setEditingTodo(null);
  };

  // Filter todos based on search
  const filteredTodos = todos.filter((todo) =>
    todo.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#fef6e4',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={3}
          sx={{
            backgroundColor: '#001858',
            color: '#fffffe',
            p: 3,
            borderRadius: 3,
            position: 'relative',
          }}
        >
          <Typography
            variant="h4"
            sx={{
              textAlign: 'center',
              mb: 3,
              fontWeight: 600,
              color: '#fffffe',
            }}
          >
            My Todo List
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: 1,
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <TextField
              fullWidth
              placeholder="Type to search your todo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#001858' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                flex: 1,
                minWidth: '200px',
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#f3d2c1',
                  borderRadius: 2,
                  '& fieldset': {
                    borderColor: '#001858',
                  },
                  '&:hover': {
                    backgroundColor: '#fffffe',
                  },
                  '&:hover fieldset': {
                    borderColor: '#f582ae',
                  },
                  '&.Mui-focused': {
                    backgroundColor: '#fffffe',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#f582ae',
                  },
                },
                '& .MuiInputBase-input': {
                  color: '#001858',
                },
              }}
            />
            <IconButton
              onClick={sortByName}
              title="Sort by Name"
              sx={{
                backgroundColor: '#f3d2c1',
                color: '#001858',
                '&:hover': {
                  backgroundColor: '#f582ae',
                },
              }}
            >
              <SortByAlphaIcon />
            </IconButton>
            <IconButton
              onClick={sortByDate}
              title="Sort by Date"
              sx={{
                backgroundColor: '#f3d2c1',
                color: '#001858',
                '&:hover': {
                  backgroundColor: '#f582ae',
                },
              }}
            >
              <DateRangeIcon />
            </IconButton>
          </Box>
        </Paper>

        <Paper
          elevation={2}
          sx={{
            mt: 3,
            p: 2,
            backgroundColor: '#fffffe',
            borderRadius: 3,
            minHeight: '400px',
          }}
        >
          {filteredTodos.length === 0 ? (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '300px',
                color: '#172c66',
              }}
            >
              <Typography variant="h6">
                {searchQuery
                  ? 'No todos match your search'
                  : 'No todos yet. Click the + button to add one!'}
              </Typography>
            </Box>
          ) : (
            <List>
              {filteredTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={handleEdit}
                />
              ))}
            </List>
          )}
        </Paper>

        <Fab
          color="secondary"
          aria-label="add"
          onClick={() => setDialogOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 32,
            right: 32,
            backgroundColor: '#f582ae',
            color: '#001858',
            '&:hover': {
              backgroundColor: '#f36d9e',
            },
          }}
        >
          <AddIcon />
        </Fab>

        <AddTodoDialog
          open={dialogOpen}
          onClose={handleDialogClose}
          onSave={handleDialogSave}
          editingTodo={editingTodo}
        />
      </Container>
    </Box>
  );
}

export default App;
