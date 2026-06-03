import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, FiGrid, FiUsers, FiMail, FiDollarSign, 
  FiCheckSquare, FiImage, FiUser, FiX 
} from 'react-icons/fi';

const menuItems = [
  { path: '/', name: 'Home', icon: FiHome },
  { path: '/dashboard', name: 'Dashboard', icon: FiGrid },
  { path: '/guests', name: 'Guests', icon: FiUsers },
  { path: '/invitations', name: 'Invitations', icon: FiMail },
  { path: '/expenses', name: 'Expenses', icon: FiDollarSign },
  { path: '/tasks', name: 'Tasks', icon: FiCheckSquare },
  { path: '/gallery', name: 'Gallery', icon: FiImage },
  { path: '/profile', name: 'Profile', icon: FiUser },
];

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        transition={{ type: 'tween' }}
        className={`fixed top-0 left-0 h-full w-64 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-2xl z-50 lg:translate-x-0 transition-transform duration-300`}
      >
        <div className="flex justify-end p-4 lg:hidden">
          <button onClick={() => setSidebarOpen(false)} className="p-2">
            <FiX size={24} />
          </button>
        </div>

        <div className="px-4 py-6">
          <div className="mb-8 text-center">
            <h2 className="text-xl font-playfair font-bold gradient-bg bg-clip-text text-transparent">
              WeddingTrack
            </h2>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-500 to-purple-500 text-white shadow-lg'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`
                }
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;