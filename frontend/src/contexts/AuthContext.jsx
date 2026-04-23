import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
  registerUser,
  loginUser,
  getCurrentUser,
  uploadAvatarService,
} from '../api/authService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await getCurrentUser();
      setUser(res.data.data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const register = async (data) => {
    try {
      const res = await registerUser(data);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      toast.success('Registered!');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message);
      return false;
    }
  };

  const login = async (data) => {
    try {
      const res = await loginUser(data);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      toast.success('Login success');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const uploadAvatar = async (file) => {
    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const res = await uploadAvatarService(formData);
      setUser(res.data.data);
      toast.success('Avatar updated');
    } catch {
      toast.error('Upload failed');
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, uploadAvatar }}>
      {children}
    </AuthContext.Provider>
  );
};