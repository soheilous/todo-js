import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@mui/material';

const AddTodoDialog = ({ open, onClose, onSave, editingTodo }) => {
  const [todoText, setTodoText] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setTodoText(editingTodo.name);
    } else {
      setTodoText('');
    }
  }, [editingTodo, open]);

  const handleSave = () => {
    if (todoText.trim()) {
      onSave(todoText);
      setTodoText('');
      onClose();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: '#fef6e4',
        },
      }}
    >
      <DialogTitle sx={{ color: '#001858', fontWeight: 600 }}>
        {editingTodo ? 'Edit Todo' : 'Add New Todo'}
      </DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          fullWidth
          variant="outlined"
          placeholder="Type your todo..."
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          onKeyPress={handleKeyPress}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#f3d2c1',
              borderRadius: 2,
              '& fieldset': {
                borderColor: '#001858',
              },
              '&:hover fieldset': {
                borderColor: '#001858',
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
      </DialogContent>
      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button
          onClick={onClose}
          sx={{
            color: '#001858',
            '&:hover': {
              backgroundColor: 'rgba(0, 24, 88, 0.05)',
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={!todoText.trim()}
        >
          {editingTodo ? 'Save' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddTodoDialog;
