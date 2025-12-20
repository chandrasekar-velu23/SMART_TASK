import { useState } from 'react';
import { Card, CardContent, Typography, IconButton, Box, TextField, Button } from '@mui/material';
import { FaEdit, FaTrash, FaSave, FaTimes } from 'react-icons/fa';
import { useTasks } from '../context/TaskContext';

export default function TaskCard({ task }) {
  const { editTask, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ title: task.title, description: task.description });

  const handleSave = () => {
    if (!editData.title.trim()) return;
    editTask(task.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ title: task.title, description: task.description });
    setIsEditing(false);
  };

  return (
    <Card sx={{ mb: 2, boxShadow: 2, borderRadius: 2 }}>
      <CardContent>
        {isEditing ? (
          <Box display="flex" flexDirection="column" gap={2}>
            <TextField
              label="Task Title"
              variant="outlined"
              fullWidth
              value={editData.title}
              onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            />
            <TextField
              label="Description"
              variant="outlined"
              fullWidth
              multiline
              rows={3}
              value={editData.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
            />
            <Box display="flex" justifyContent="flex-end" gap={1}>
              <Button variant="outlined" color="secondary" startIcon={<FaTimes />} onClick={handleCancel}>
                Cancel
              </Button>
              <Button variant="contained" color="primary" startIcon={<FaSave />} onClick={handleSave}>
                Save
              </Button>
            </Box>
          </Box>
        ) : (
          <Box display="flex" justifyContent="space-between" alignItems="flex-start">
            <Box>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                {task.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {task.description}
              </Typography>
            </Box>
            <Box display="flex" gap={1}>
              <IconButton color="primary" onClick={() => setIsEditing(true)} aria-label="Edit Task">
                <FaEdit />
              </IconButton>
              <IconButton color="error" onClick={() => deleteTask(task.id)} aria-label="Delete Task">
                <FaTrash />
              </IconButton>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}