import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={toggleDarkMode}
      className="p-2 rounded-full glassmorphism"
    >
      {darkMode ? <FiSun className="text-yellow-400" size={20} /> : <FiMoon size={20} />}
    </motion.button>
  );
};

export default ThemeToggle;