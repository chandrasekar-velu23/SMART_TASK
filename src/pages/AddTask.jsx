import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft, FaLightbulb, FaExclamationCircle } from 'react-icons/fa';

// Helper function to determine the quadrant based on the matrix logic
const getQuadrantInfo = (isImportant, isUrgent) => {
  if (isImportant === null || isUrgent === null) {
    return null; // Not enough information yet
  }
  if (isImportant && isUrgent) {
    return { quadrant: 'Do Now', color: 'text-red-600', bgColor: 'bg-red-50' };
  }
  if (isImportant && !isUrgent) {
    return { quadrant: 'Schedule', color: 'text-blue-600', bgColor: 'bg-blue-50' };
  }
  if (!isImportant && isUrgent) {
    return { quadrant: 'Delegate', color: 'text-orange-600', bgColor: 'bg-orange-50' };
  }
  if (!isImportant && !isUrgent) {
    return { quadrant: 'Eliminate', color: 'text-gray-500', bgColor: 'bg-gray-50' };
  }
  return null;
};

/**
 * A redesigned page to add tasks using the Eisenhower Matrix classification.
 */
const AddTask = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isImportant: null, // Use null for unanswered
    isUrgent: null,
    dueDate: '',
  });
  const [error, setError] = useState('');

  // Memoize the quadrant calculation to avoid re-calculating on every render
  const quadrantInfo = useMemo(
    () => getQuadrantInfo(formData.isImportant, formData.isUrgent),
    [formData.isImportant, formData.isUrgent]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // --- Validation Rules ---
    if (!formData.title.trim()) {
      setError('A Task Title is required.');
      return;
    }
    if (formData.isImportant === null || formData.isUrgent === null) {
      setError('Please answer both classification questions.');
      return;
    }
    if (formData.isUrgent && !formData.dueDate) {
      setError('A Due Date is required for urgent tasks.');
      return;
    }
    // --- End Validation ---
    
    // Confirmation for "Eliminate" quadrant tasks
    if (quadrantInfo?.quadrant === 'Eliminate') {
      if (!window.confirm('This task may not be worth doing. Are you sure you want to add it?')) {
        return; // Stop submission if user cancels
      }
    }

    // Create the new task object with the required structure
    const newTask = {
      id: Date.now().toString(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      isImportant: formData.isImportant,
      isUrgent: formData.isUrgent,
      quadrant: quadrantInfo.quadrant,
      dueDate: formData.dueDate || null, // Store null if no due date
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage and redirect
    try {
      const existingTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      localStorage.setItem('tasks', JSON.stringify([...existingTasks, newTask]));
      navigate('/tasks');
    } catch (err) {
      setError('Failed to save task. Please try again.');
      console.error(err);
    }
  };

  const QuestionButton = ({ value, currentValue, onSelect, children }) => (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={`w-full py-3 px-4 rounded-lg font-semibold border-2 transition-all ${
        currentValue === value
          ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
          : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-2xl mx-auto">
        <Link to="/tasks" className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 font-semibold">
          <FaArrowLeft />
          Back to Tasks List
        </Link>

        <div className="bg-white rounded-lg shadow-lg">
          <div className="p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Classify Your Task</h1>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 flex items-center gap-3">
                <FaExclamationCircle/> <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* --- Core Info --- */}
              <div className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-1">Task Title <span className="text-red-500">*</span></label>
                  <input type="text" id="title" name="title" value={formData.title} onChange={e => setFormData(p => ({...p, title: e.target.value}))} placeholder="e.g., Draft Q3 marketing strategy" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">Description (Optional)</label>
                  <textarea id="description" name="description" value={formData.description} onChange={e => setFormData(p => ({...p, description: e.target.value}))} placeholder="Add more context or details..." rows="3" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                </div>
              </div>

              {/* --- Eisenhower Questions --- */}
              <div className="space-y-6 p-6 border-t border-b">
                {/* Importance */}
                <div>
                  <label className="block font-semibold text-gray-800 mb-2">1. Is this task important?</label>
                  <p className="text-sm text-gray-500 mb-3">Does it directly contribute to your main goals or long-term success?</p>
                  <div className="flex gap-4">
                    <QuestionButton value={true} currentValue={formData.isImportant} onSelect={val => setFormData(p => ({...p, isImportant: val}))}>Yes</QuestionButton>
                    <QuestionButton value={false} currentValue={formData.isImportant} onSelect={val => setFormData(p => ({...p, isImportant: val}))}>No</QuestionButton>
                  </div>
                </div>

                {/* Urgency */}
                <div>
                  <label className="block font-semibold text-gray-800 mb-2">2. Is this task urgent?</label>
                  <p className="text-sm text-gray-500 mb-3">Does it require immediate action to avoid negative consequences?</p>
                  <div className="flex gap-4">
                    <QuestionButton value={true} currentValue={formData.isUrgent} onSelect={val => setFormData(p => ({...p, isUrgent: val}))}>Yes</QuestionButton>
                    <QuestionButton value={false} currentValue={formData.isUrgent} onSelect={val => setFormData(p => ({...p, isUrgent: val}))}>No</QuestionButton>
                  </div>
                </div>
              </div>
              
              {/* --- Quadrant & Due Date --- */}
              <div className="space-y-6">
                {quadrantInfo && (
                  <div className={`p-4 rounded-lg transition-all ${quadrantInfo.bgColor}`}>
                    <h3 className={`font-bold text-lg ${quadrantInfo.color}`}>Quadrant: {quadrantInfo.quadrant}</h3>
                    <p className="text-sm text-gray-600">This task should be handled accordingly.</p>
                  </div>
                )}
                
                <div>
                  <label htmlFor="dueDate" className="block text-sm font-semibold text-gray-700 mb-1">
                    Due Date {formData.isUrgent && <span className="text-red-500 font-bold">* (Required for urgent tasks)</span>}
                  </label>
                  <input type="date" id="dueDate" name="dueDate" value={formData.dueDate} onChange={e => setFormData(p => ({...p, dueDate: e.target.value}))} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
              </div>
              
              <div className="flex justify-end pt-4 border-t mt-8">
                <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Add Task to List
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
