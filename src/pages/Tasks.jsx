import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { useTaskManager } from '../hooks/useTaskManager'; // Import the new custom hook

/**
 * The main page for displaying and managing all user tasks.
 * It now uses the centralized useTaskManager hook for all its logic.
 */
const Tasks = () => {
  const [filter, setFilter] = useState('All');
  // Use the custom hook to get all task-related logic and state
  const {
    tasks,
    modalState,
    setModalState,
    handleCloseModal,
    handleCompleteTask,
    handleDeleteTask,
    handleUpdateTask,
  } = useTaskManager();

  // Memoized filtering of tasks based on the current filter state
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => filter === 'All' || task.status === filter)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tasks, filter]);

  return (
    <>
      {/* --- Main Page Content --- */}
      <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
            <Link to="/tasks/new" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
              <FaPlus size={14} /><span>Add New Task</span>
            </Link>
          </div>
          
          <div className="flex space-x-2 mb-6 border-b pb-2">
            {['All', 'Pending', 'Completed'].map(status => (
              <button key={status} onClick={() => setFilter(status)} className={`px-4 py-1 rounded-full text-sm font-semibold transition-colors ${filter === status ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>
                {status}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {tasks.length === 0 ? (
              <div className="text-center bg-white p-12 rounded-lg shadow-sm"><h2 className="text-xl font-semibold text-gray-700">No tasks yet!</h2><p className="text-gray-500 mt-2">Click "Add New Task" to get started.</p></div>
            ) : filteredTasks.length === 0 ? (
              <div className="text-center bg-white p-12 rounded-lg shadow-sm"><h2 className="text-xl font-semibold text-gray-700">No {filter.toLowerCase()} tasks.</h2><p className="text-gray-500 mt-2">Try selecting another filter.</p></div>
            ) : (
              filteredTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onComplete={handleCompleteTask}
                  onDelete={handleDeleteTask}
                  onClick={() => setModalState({ type: 'details', task })} // Open details modal on click
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* --- Modal Rendering --- */}
      {modalState.type && (
        <TaskModal
          modalState={modalState}
          onClose={handleCloseModal}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          onComplete={handleCompleteTask}
          onSetModalState={setModalState} // Pass the state setter function
        />
      )}
    </>
  );
};

export default Tasks;