import React from 'react';
import TaskItem from './TaskItem';
import '../../styles/tasks.css';

const TaskList = ({ tasks, onUpdateTask, onDeleteTask }) => {
  // Assure que tasks est toujours un tableau
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  return (
    <div className="task-list">
      <h3>Your Tasks</h3>
      {safeTasks.length === 0 ? (
        <p>No tasks found. Add a new task to get started!</p>
      ) : (
        <ul>
          {safeTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;