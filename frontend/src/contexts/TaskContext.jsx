import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
    }
  }, [isAuthenticated]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/tasks');
      setTasks(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData) => {
    try {
      const formData = new FormData();
      Object.keys(taskData).forEach(key => {
        if (taskData[key] !== undefined && taskData[key] !== null) {
          formData.append(key, taskData[key]);
        }
      });
      
      const response = await axios.post('http://localhost:5000/api/tasks', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setTasks([response.data.data, ...tasks]);
      toast.success('Task created successfully!');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
      return false;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const formData = new FormData();
      Object.keys(taskData).forEach(key => {
        if (taskData[key] !== undefined && taskData[key] !== null) {
          formData.append(key, taskData[key]);
        }
      });
      
      const response = await axios.put(`http://localhost:5000/api/tasks/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setTasks(tasks.map(task => task._id === id ? response.data.data : task));
      toast.success('Task updated successfully!');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
      return false;
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
      toast.success('Task deleted successfully!');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
      return false;
    }
  };

  const getFilteredTasks = () => {
    if (filter === 'all') return tasks;
    if (filter === 'completed') return tasks.filter(task => task.status === 'completed');
    if (filter === 'pending') return tasks.filter(task => task.status === 'pending');
    if (filter === 'in-progress') return tasks.filter(task => task.status === 'in-progress');
    return tasks;
  };

  const value = {
    tasks,
    loading,
    filter,
    setFilter,
    createTask,
    updateTask,
    deleteTask,
    fetchTasks,
    getFilteredTasks,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};