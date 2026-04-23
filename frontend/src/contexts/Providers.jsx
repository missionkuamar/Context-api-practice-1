import { AuthProvider } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';
import { Toaster } from 'react-hot-toast';

const Providers = ({ children }) => {
  return (
    <AuthProvider>
      <TaskProvider>
        <Toaster position="top-right" />
        {children}
      </TaskProvider>
    </AuthProvider>
  );
};

export default Providers;