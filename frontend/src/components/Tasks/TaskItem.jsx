import React, { useState } from 'react';
import '../../styles/tasks.css';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState({ ...task });

  const handleUpdate = () => {
    onUpdate(task._id, editedTask);
    setIsEditing(false);
  };

  return (
    <li className={`task-item priority-${task.priority.toLowerCase()}`}>
      {!isEditing ? (
        <>
          <div className="task-content">
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <div className="task-meta">
              <span>Priority: {task.priority}</span>
              <span>Status: {task.status}</span>
              {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
            </div>
          </div>
          <div className="task-actions">
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => onDelete(task._id)}>Delete</button>
          </div>
        </>
      ) : (
        <div className="task-edit-form">
          <input
            type="text"
            value={editedTask.title}
            onChange={(e) => setEditedTask({...editedTask, title: e.target.value})}
          />
          <textarea
            value={editedTask.description}
            onChange={(e) => setEditedTask({...editedTask, description: e.target.value})}
          />
          <select
            value={editedTask.priority}
            onChange={(e) => setEditedTask({...editedTask, priority: e.target.value})}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <select
            value={editedTask.status}
            onChange={(e) => setEditedTask({...editedTask, status: e.target.value})}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
          <input
            type="date"
            value={editedTask.dueDate ? editedTask.dueDate.split('T')[0] : ''}
            onChange={(e) => setEditedTask({...editedTask, dueDate: e.target.value})}
          />
          <div className="edit-actions">
            <button onClick={handleUpdate}>Save</button>
            <button onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </div>
      )}
    </li>
  );
};

export default TaskItem;