import React, { useState, useEffect, useMemo, useRef } from 'react';
import { FaTimes, FaEdit, FaTrash, FaCalendarAlt, FaLightbulb, FaExclamationCircle } from 'react-icons/fa';

const getQuadrantInfo = (isImportant, isUrgent) => {
  if (isImportant && isUrgent) return { q: 'Do Now', color: 'text-red-600' };
  if (isImportant && !isUrgent) return { q: 'Schedule', color: 'text-blue-600' };
  if (!isImportant && isUrgent) return { q: 'Delegate', color: 'text-orange-600' };
  if (!isImportant && !isUrgent) return { q: 'Eliminate', color: 'text-gray-500' };
  return { q: 'N/A', color: 'text-gray-400' };
};

const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-CA');

const TaskModal = ({ modalState, onUpdate, onDelete, onComplete, onClose, onSetModalState }) => {
  const { type, task } = modalState;
  const modalRef = useRef(null);

  const [editData, setEditData] = useState(null);
  const [error, setError] = useState('');
  const [showReschedule, setShowReschedule] = useState(false);

  useEffect(() => {
    if (type === 'edit' && task) {
      setEditData({ ...task, dueDate: task.dueDate ? formatDate(task.dueDate) : '' });
    } else {
      setEditData(null);
    }
    setError('');
    setShowReschedule(false);
  }, [type, task]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const derivedQuadrant = useMemo(
    () => editData ? getQuadrantInfo(editData.isImportant, editData.isUrgent) : null,
    [editData]
  );
  
  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSave = () => {
    if (!editData.title.trim()) {
      setError('Title cannot be empty.');
      return;
    }
    if (editData.isUrgent && !editData.dueDate) {
      setError('An urgent task must have a due date.');
      return;
    }

    const updatedTask = {
      ...editData,
      quadrant: derivedQuadrant.q,
      updatedAt: new Date().toISOString(),
    };
    onUpdate(updatedTask);
  };
  
  const handleReschedule = (days) => {
    const newDueDate = new Date();
    newDueDate.setDate(newDueDate.getDate() + days);
    onUpdate({ ...task, dueDate: newDueDate.toISOString(), status: 'Pending' });
  };

  const handlePickDate = (e) => {
    onUpdate({ ...task, dueDate: new Date(e.target.value).toISOString(), status: 'Pending' });
  }

  const renderDetailsView = () => (
    <>
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{task.title}</h2>
        <div className="flex items-center gap-2">
            <button onClick={() => onSetModalState({ type: 'edit', task })} className="p-2 rounded-full hover:bg-gray-200 transition-colors" title="Edit Task"><FaEdit /></button>
            <button onClick={() => onDelete(task.id)} className="p-2 rounded-full hover:bg-red-100 text-gray-500 hover:text-red-500 transition-colors" title="Delete Task"><FaTrash /></button>
        </div>
      </div>
      <p className="text-gray-600 mb-6">{task.description || 'No description provided.'}</p>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="font-semibold text-gray-500">Quadrant:</div> <div className={getQuadrantInfo(task.isImportant, task.isUrgent).color}>{task.quadrant}</div>
        <div className="font-semibold text-gray-500">Status:</div> <div className={task.status === 'Completed' ? 'text-green-600' : 'text-yellow-600'}>{task.status}</div>
        <div className="font-semibold text-gray-500">Due Date:</div> <div>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}</div>
        <div className="font-semibold text-gray-500">Created:</div> <div>{new Date(task.createdAt).toLocaleDateString()}</div>
      </div>
    </>
  );

  const renderEditView = () => (
    <>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Task</h2>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <div className="space-y-4">
        <input type="text" name="title" value={editData.title} onChange={handleEditChange} className="w-full p-2 border rounded" placeholder="Task Title"/>
        <textarea name="description" value={editData.description} onChange={handleEditChange} className="w-full p-2 border rounded" placeholder="Description" rows="3"></textarea>
        <div className="border p-3 rounded-lg">
            <label className="font-semibold block mb-2">Is this task important?</label>
            <div>
                <input type="radio" id="imp-yes" name="isImportant" checked={editData.isImportant === true} onChange={() => setEditData(p=>({...p, isImportant: true}))} /><label htmlFor="imp-yes" className="ml-2 mr-4">Yes</label>
                <input type="radio" id="imp-no" name="isImportant" checked={editData.isImportant === false} onChange={() => setEditData(p=>({...p, isImportant: false}))} /><label htmlFor="imp-no" className="ml-2">No</label>
            </div>
        </div>
        <div className="border p-3 rounded-lg">
            <label className="font-semibold block mb-2">Is this task urgent?</label>
            <div>
                <input type="radio" id="urg-yes" name="isUrgent" checked={editData.isUrgent === true} onChange={() => setEditData(p=>({...p, isUrgent: true}))} /><label htmlFor="urg-yes" className="ml-2 mr-4">Yes</label>
                <input type="radio" id="urg-no" name="isUrgent" checked={editData.isUrgent === false} onChange={() => setEditData(p=>({...p, isUrgent: false}))} /><label htmlFor="urg-no" className="ml-2">No</label>
            </div>
        </div>
        {derivedQuadrant && <p className={`font-semibold ${derivedQuadrant.color}`}>Calculated Quadrant: {derivedQuadrant.q}</p>}
        <div>
            <label className="block text-sm font-medium">Due Date {editData.isUrgent && <span className="text-red-500">*</span>}</label>
            <input type="date" name="dueDate" value={editData.dueDate} onChange={handleEditChange} className="w-full p-2 border rounded"/>
        </div>
        <div className="flex justify-end gap-4 mt-6">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Save Changes</button>
        </div>
      </div>
    </>
  );
  
  const renderReminderView = () => {
    const isOverdue = new Date(task.dueDate) < new Date();
    const suggestion = getQuadrantInfo(task.isImportant, task.isUrgent);
    
    return (
        <>
            <div className="text-center">
                <FaExclamationCircle className="text-yellow-500 text-5xl mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">Task Reminder</h2>
                <p className="text-lg mt-2 mb-1 font-semibold text-gray-700">"{task.title}"</p>
                <p className={`font-bold ${isOverdue ? 'text-red-600' : 'text-yellow-600'}`}>
                    {isOverdue ? `Was due on ${new Date(task.dueDate).toLocaleDateString()}` : 'Is due today!'}
                </p>
            </div>

            {!showReschedule ? (
                 <div className="flex justify-center gap-4 mt-8">
                    <button onClick={() => onComplete(task.id)} className="px-6 py-2 rounded bg-green-600 text-white font-semibold hover:bg-green-700">Mark Completed</button>
                    <button onClick={() => setShowReschedule(true)} className="px-6 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700">Reschedule</button>
                </div>
            ) : (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-bold text-center mb-3">Reschedule Options</h3>
                     <div className="space-y-2">
                        <button onClick={() => handleReschedule(1)} className="w-full p-2 text-center rounded bg-white border hover:bg-gray-100">Tomorrow</button>
                        <button onClick={() => handleReschedule(7)} className="w-full p-2 text-center rounded bg-white border hover:bg-gray-100">Next Week</button>
                        <input type="date" onChange={handlePickDate} className="w-full p-2 border rounded" />
                    </div>
                    {suggestion && (
                        <div className="mt-4 text-xs text-center text-gray-500 italic p-2 bg-yellow-50 rounded-md flex items-center gap-2 justify-center">
                            <FaLightbulb/> 
                            <span>{
                                {
                                    'Do Now': 'Suggestion: Reschedule within 24 hours.',
                                    'Schedule': 'Suggestion: Schedule for later this week.',
                                    'Delegate': 'Suggestion: Consider delegating this task.',
                                    'Eliminate': 'Suggestion: Consider removing this task entirely.'
                                }[suggestion.q]
                            }</span>
                        </div>
                    )}
                </div>
            )}
        </>
    );
  };

  const renderContent = () => {
    switch (type) {
      case 'edit': return renderEditView();
      case 'reminder': return renderReminderView();
      case 'details':
      default: return renderDetailsView();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in-fast">
      <div ref={modalRef} className="bg-white rounded-lg shadow-2xl w-full max-w-lg p-6 m-4 animate-slide-up-fast">
        <button onClick={onClose} className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-200 transition-colors" title="Close"><FaTimes /></button>
        {renderContent()}
      </div>
    </div>
  );
};

export default TaskModal;