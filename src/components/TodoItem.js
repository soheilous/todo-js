import React from 'react';
import {
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
  Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  return (
    <ListItem
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        backgroundColor: todo.completed ? '#888' : '#f3d2c1',
        '&:hover': {
          backgroundColor: todo.completed ? '#999' : '#fef6e4',
        },
        transition: 'all 0.3s',
      }}
    >
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        sx={{
          color: '#001858',
          '&.Mui-checked': {
            color: '#8bd3dd',
          },
        }}
      />
      <ListItemText
        primary={todo.name}
        sx={{
          flex: 1,
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? '#fff' : '#001858',
          '& .MuiListItemText-primary': {
            fontSize: '18px',
          },
        }}
      />
      <Box sx={{ display: 'flex', gap: 0.5 }}>
        <IconButton
          onClick={() => onEdit(todo)}
          size="small"
          sx={{
            color: todo.completed ? '#fff' : '#001858',
            '&:hover': {
              backgroundColor: 'rgba(0, 24, 88, 0.1)',
            },
          }}
        >
          <EditIcon />
        </IconButton>
        <IconButton
          onClick={() => onDelete(todo.id)}
          size="small"
          sx={{
            color: todo.completed ? '#fff' : '#f44336',
            '&:hover': {
              backgroundColor: 'rgba(244, 67, 54, 0.1)',
            },
          }}
        >
          <DeleteIcon />
        </IconButton>
      </Box>
    </ListItem>
  );
};

export default TodoItem;
