import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { useTaskManager } from '../hooks/useTaskManager'; // Import the new custom hook

// --- Sub-Component for Quadrant Styling ---
const Quadrant = ({ title, tasks, bgColor, rotation, onCardClick, onComplete, onDelete }) => (
  <div
    className={`p-4 sm:p-6 rounded-lg shadow-lg ${bgColor} ${rotation} transition-transform transform hover:scale-105`}
    style={{ minHeight: '40vh' }}
  >
    <h2 className="font-bold text-xl sm:text-2xl text-gray-800 mb-4 pb-2 border-b-2 border-gray-800 border-opacity-20">
      {title}
    </h2>
    <div className="space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(40vh - 4rem)' }}>
      {tasks.length === 0 ? (
        <p className="text-gray-600 italic text-center py-8 text-sm">No tasks here.</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={onComplete}
            onDelete={onDelete}
            onClick={() => onCardClick(task)} // Open modal on click
          />
        ))
      )}
    </div>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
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

  // Filter tasks into their respective quadrants
  const q1Tasks = tasks.filter(t => t.quadrant === 'Do Now');
  const q2Tasks = tasks.filter(t => t.quadrant === 'Schedule');
  const q3Tasks = tasks.filter(t => t.quadrant === 'Delegate');
  const q4Tasks = tasks.filter(t => t.quadrant === 'Eliminate');

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          {/* --- Header --- */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome, <span className="text-indigo-600">{user?.name || 'User'}</span>!
            </h1>
            <p className="text-gray-500 mt-1">Here's your Eisenhower Matrix for today.</p>
          </div>

          {/* --- Main Matrix Grid with Sticky Note styling --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Quadrant
              title="🔴 Do Now"
              tasks={q1Tasks}
              bgColor="bg-red-200"
              rotation="transform -rotate-1"
              onCardClick={(task) => setModalState({ type: 'details', task })}
              onComplete={handleCompleteTask}
              onDelete={handleDeleteTask}
            />
            <Quadrant
              title="🔵 Schedule"
              tasks={q2Tasks}
              bgColor="bg-blue-200"
              rotation="transform rotate-1"
              onCardClick={(task) => setModalState({ type: 'details', task })}
              onComplete={handleCompleteTask}
              onDelete={handleDeleteTask}
            />
            <Quadrant
              title="🟠 Delegate"
              tasks={q3Tasks}
              bgColor="bg-orange-200"
              rotation="transform -rotate-1"
              onCardClick={(task) => setModalState({ type: 'details', task })}
              onComplete={handleCompleteTask}
              onDelete={handleDeleteTask}
            />
            <Quadrant
              title="⚪️ Eliminate"
              tasks={q4Tasks}
              bgColor="bg-gray-200"
              rotation="transform rotate-1"
              onCardClick={(task) => setModalState({ type: 'details', task })}
              onComplete={handleCompleteTask}
              onDelete={handleDeleteTask}
            />
          </div>
        </div>

        {/* --- Floating Action Button --- */}
        <Link
          to="/tasks/new"
          className="fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 rounded-full shadow-lg flex items-center justify-center text-white text-3xl hover:bg-indigo-700 transition-all transform hover:scale-110"
          aria-label="Add New Task"
        >
          <FaPlus />
        </Link>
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
}