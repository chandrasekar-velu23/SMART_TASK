import { FaCheckCircle, FaTrash } from 'react-icons/fa'

export default function TaskCard({ task, onComplete, onDelete, onClick }) {
  return (
    <div
      className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-purple-500 group cursor-pointer"
      onClick={() => onClick(task)} // Make the whole card clickable
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold text-gray-800 ${task.completed ? 'line-through text-gray-500' : ''}`}>
            {task.title}
          </h3>
          <p className={`text-sm ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
            {task.description}
          </p>
          <div className="flex gap-2 mt-2">
            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
              {task.importance}
            </span>
            <span className="text-xs px-2 py-1 bg-orange-100 text-orange-800 rounded">
              {task.urgency}
            </span>
          </div>
        </div>

        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => { e.stopPropagation(); onComplete(task.id); }} // Stop propagation to prevent card click
            className={`p-2 rounded-lg transition-all ${
              task.completed
                ? 'bg-gray-300 text-gray-600'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
            title={task.completed ? 'Undo' : 'Complete'}
          >
            <FaCheckCircle />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(task.id); }} // Stop propagation to prevent card click
            className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all"
            title="Delete"
          >
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  )
}
