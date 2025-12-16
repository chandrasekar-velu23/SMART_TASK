import { useState, useEffect } from 'react';

export const useTaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [modalState, setModalState] = useState({ type: null, task: null });

 
  useEffect(() => {
    try {
      const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      setTasks(storedTasks);

 
      const today = new Date();
      today.setHours(0, 0, 0, 0); 

      const taskToRemind = storedTasks.find(task =>
        task.status === 'Pending' &&
        task.dueDate && 
        new Date(task.dueDate) <= today &&
        !task.reminderShown
      );

      if (taskToRemind) {
        setModalState({ type: 'reminder', task: taskToRemind });
        const updatedTasks = storedTasks.map(t =>
          t.id === taskToRemind.id ? { ...t, reminderShown: true } : t
        );
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
      }
    } catch (err) {
      console.error("Failed to process tasks from localStorage", err);
      setTasks([]);
    }
  }, []); 
  const updateTasks = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem('tasks', JSON.stringify(newTasks));
    setModalState({ type: null, task: null });
  };

  const handleCompleteTask = (taskId) => {
    const newTasks = tasks.map(task =>
      task.id === taskId
        ? { ...task, status: task.status === 'Completed' ? 'Pending' : 'Completed' }
        : task
    );
    updateTasks(newTasks);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to permanently delete this task?')) {
      const newTasks = tasks.filter(task => task.id !== taskId);
      updateTasks(newTasks);
    }
  };

  const handleUpdateTask = (updatedTask) => {
    const newTasks = tasks.map(task => (task.id === updatedTask.id ? updatedTask : task));
    updateTasks(newTasks);
  };
  
  const handleCloseModal = () => {
    setModalState({ type: null, task: null });
  };

  return {
    tasks,
    modalState,
    setModalState,
    handleCloseModal,
    handleCompleteTask,
    handleDeleteTask,
    handleUpdateTask,
  };
};
