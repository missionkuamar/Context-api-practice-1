import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
  getTasks,
  createTaskService,
  updateTaskService,
  deleteTaskService,
} from '../api/taskService';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchTasks();
    else setTasks([]);
  }, [user]);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data.data);
    } catch {
      toast.error('Fetch failed');
    }
  };

  const createTask = async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([k, v]) => v && formData.append(k, v));

    try {
      const res = await createTaskService(formData);
      setTasks((prev) => [res.data.data, ...prev]);
      toast.success('Task created');
    } catch {
      toast.error('Create failed');
    }
  };

  const updateTask = async (id, data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([k, v]) => v && formData.append(k, v));

    try {
      const res = await updateTaskService(id, formData);
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? res.data.data : t))
      );
      toast.success('Updated');
    } catch {
      toast.error('Update failed');
    }
  };

  const deleteTask = async (id) => {
    try {
      await deleteTaskService(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success('Deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  const filteredTasks = tasks.filter((t) =>
    filter === 'all' ? true : t.status === filter
  );

  return (
    <TaskContext.Provider
      value={{
        tasks: filteredTasks,
        setFilter,
        createTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};