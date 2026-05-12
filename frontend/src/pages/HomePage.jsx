import React, { useState, useEffect, useCallback } from 'react';
import TaskForm from '../components/Tasks/TaskForm';
import TaskList from '../components/Tasks/TaskList';
import { getTasks, createTask, updateTask, deleteTask } from '../services/taskService';

const HomePage = ({ user }) => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = useCallback(async () => {
    try {
      const response = await getTasks(user?._id);
      setTasks(response.data || []);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
      setTasks([]);
    }
  }, [user?._id]);

  const handleAddTask = async (taskData) => {
    try {
      await createTask(taskData);
      await fetchTasks();
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  const handleUpdateTask = async (taskId, updatedData) => {
    try {
      await updateTask(taskId, updatedData);
      await fetchTasks();
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      await fetchTasks();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchTasks();
    }
  }, [user?._id, fetchTasks]);

  return (
    <div className="home-page">
      <h1>Welcome, {user?.email}</h1>
      <TaskForm 
        userId={user?._id} 
        onTaskAdded={handleAddTask} 
      />
      <TaskList 
        tasks={tasks} 
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
};

export default HomePage;