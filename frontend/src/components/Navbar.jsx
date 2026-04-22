import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FiLogOut, FiUser, FiHome, FiList } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAdmin, isModerator } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-gray-800">
            Task Manager
          </Link>

          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-1 text-gray-600 hover:text-gray-900">
              <FiHome />
              <span>Home</span>
            </Link>
            
            <Link to="/tasks" className="flex items-center space-x-1 text-gray-600 hover:text-gray-900">
              <FiList />
              <span>Tasks</span>
            </Link>

            {(isAdmin || isModerator) && (
              <Link to="/admin" className="text-gray-600 hover:text-gray-900">
                Admin Panel
              </Link>
            )}

            <div className="relative group">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
                <FiUser />
                <span>{user?.name}</span>
              </button>
              
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg hidden group-hover:block">
                <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <FiLogOut className="inline mr-2" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;