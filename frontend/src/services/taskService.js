import api from './api';

export const getTasks = async (userId) => {
  try {
    const response = await api.get(`/tasks/user/${userId}`);
    return {
      success: true,
      data: Array.isArray(response.data?.data) ? response.data.data : []
    };
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return { success: false, data: [] };
  }
};

export const createTask = (taskData) => {
  return api.post('/tasks', taskData);
};

export const updateTask = (id, taskData) => {
  return api.put(`/tasks/${id}`, taskData);
};

export const deleteTask = (id) => {
  return api.delete(`/tasks/${id}`);
};