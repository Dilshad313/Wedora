import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiCheckCircle, FiCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../services/api';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [progress, setProgress] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    taskName: '',
    description: '',
    dueDate: new Date().toISOString().split('T')[0],
    status: 'Pending',
  });

  useEffect(() => {
    loadTasks();
    createDefaults();
  }, []);

  const loadTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data.tasks || []);
      setProgress(data.progress || 0);
    } catch (error) {
      toast.error('Failed to load tasks');
    }
  };

  const createDefaults = async () => {
    try {
      await api.post('/tasks/defaults');
      loadTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, formData);
        toast.success('Task updated');
      } else {
        await api.post('/tasks', formData);
        toast.success('Task added');
      }
      setShowModal(false);
      resetForm();
      loadTasks();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        toast.success('Task deleted');
        loadTasks();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    try {
      await api.put(`/tasks/${task._id}`, { status: newStatus });
      loadTasks();
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const resetForm = () => {
    setEditingTask(null);
    setFormData({ taskName: '', description: '', dueDate: new Date().toISOString().split('T')[0], status: 'Pending' });
  };

  const editTask = (task) => {
    setEditingTask(task);
    setFormData({
      taskName: task.taskName,
      description: task.description,
      dueDate: task.dueDate.split('T')[0],
      status: task.status,
    });
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-playfair font-bold">Wedding Tasks</h1>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-lg"
        >
          <FiPlus /> Add Task
        </button>
      </div>

      {/* Progress Bar */}
      <div className="glassmorphism rounded-xl p-6">
        <div className="flex justify-between mb-2">
          <span>Overall Progress</span>
          <span className="font-bold text-primary-600">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-primary-500 to-purple-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {tasks.map((task, idx) => (
          <motion.div
            key={task._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glassmorphism rounded-xl p-4"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-start gap-3 flex-1">
                <button onClick={() => toggleStatus(task)} className="mt-1">
                  {task.status === 'Completed' ? (
                    <FiCheckCircle className="text-green-500" size={22} />
                  ) : (
                    <FiCircle className="text-gray-400" size={22} />
                  )}
                </button>
                <div>
                  <h3 className={`font-semibold ${task.status === 'Completed' ? 'line-through text-gray-400' : ''}`}>
                    {task.taskName}
                  </h3>
                  <p className="text-sm text-gray-500">{task.description}</p>
                  <p className="text-xs text-gray-400 mt-1">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => editTask(task)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <FiEdit2 size={18} />
                </button>
                <button onClick={() => handleDelete(task._id)} className="p-2 hover:bg-red-100 text-red-500 rounded-lg">
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full"
          >
            <h2 className="text-2xl font-semibold mb-4">{editingTask ? 'Edit Task' : 'Add Task'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Task Name"
                required
                value={formData.taskName}
                onChange={(e) => setFormData({ ...formData, taskName: e.target.value })}
                className="w-full p-3 rounded-lg border"
              />
              <textarea
                placeholder="Description"
                rows="2"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 rounded-lg border"
              />
              <input
                type="date"
                required
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full p-3 rounded-lg border"
              />
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full p-3 rounded-lg border"
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-primary-500 text-white py-2 rounded-lg">Save</button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 border py-2 rounded-lg">Cancel</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Tasks;