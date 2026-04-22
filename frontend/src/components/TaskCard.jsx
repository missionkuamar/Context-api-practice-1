import { useState } from 'react';
import { format } from 'date-fns';
import { FiEdit2, FiTrash2, FiCheckCircle, FiClock } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);
  const { isAdmin, isModerator } = useAuth();

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
  };

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-orange-100 text-orange-800',
    high: 'bg-red-100 text-red-800',
  };

  const handleStatusChange = async (newStatus) => {
    await onUpdate(task._id, { ...task, status: newStatus });
  };

  const handleSave = async () => {
    await onUpdate(task._id, editedTask);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <input
          type="text"
          value={editedTask.title}
          onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
          className="w-full mb-2 input-field"
          placeholder="Title"
        />
        <textarea
          value={editedTask.description}
          onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
          className="w-full mb-2 input-field"
          rows="3"
          placeholder="Description"
        />
        <select
          value={editedTask.status}
          onChange={(e) => setEditedTask({ ...editedTask, status: e.target.value })}
          className="w-full mb-2 input-field"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select
          value={editedTask.priority}
          onChange={(e) => setEditedTask({ ...editedTask, priority: e.target.value })}
          className="w-full mb-2 input-field"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <div className="flex justify-end space-x-2">
          <button onClick={() => setIsEditing(false)} className="btn-secondary">
            Cancel
          </button>
          <button onClick={handleSave} className="btn-primary">
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-600 hover:text-blue-800"
          >
            <FiEdit2 />
          </button>
          {(isAdmin || task.user._id === useAuth().user?.id) && (
            <button
              onClick={() => onDelete(task._id)}
              className="text-red-600 hover:text-red-800"
            >
              <FiTrash2 />
            </button>
          )}
        </div>
      </div>
      
      <p className="text-gray-600 mb-3">{task.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[task.status]}`}>
          {task.status}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
          {task.priority} priority
        </span>
      </div>
      
      {task.image && (
        <img src={task.image} alt="Task" className="mt-2 rounded-lg max-h-48 w-full object-cover" />
      )}
      
      <div className="flex justify-between items-center mt-4 pt-3 border-t">
        <div className="text-sm text-gray-500">
          Created by: {task.user?.name}
        </div>
        
        {task.status !== 'completed' && (
          <button
            onClick={() => handleStatusChange('completed')}
            className="flex items-center space-x-1 text-green-600 hover:text-green-800"
          >
            <FiCheckCircle />
            <span>Complete</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;