import { useEffect, useState } from 'react';
import api from '../services/api';
import { FiCheckCircle, FiCircle } from 'react-icons/fi';

const TaskProgress = () => {
  const [tasks, setTasks] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data.tasks || []);
      setProgress(data.progress || 0);
    } catch (error) {
      console.error(error);
    }
  };

  const toggleTask = async (taskId, currentStatus) => {
    try {
      const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Wedding Checklist Progress</h2>
        <span className="text-2xl font-bold text-primary-600">{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
        <div
          className="bg-gradient-to-r from-primary-500 to-purple-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            onClick={() => toggleTask(task._id, task.status)}
          >
            <div className="flex items-center gap-3">
              {task.status === 'Completed' ? (
                <FiCheckCircle className="text-green-500" size={20} />
              ) : (
                <FiCircle className="text-gray-400" size={20} />
              )}
              <div>
                <p className={`font-medium ${task.status === 'Completed' ? 'line-through text-gray-400' : ''}`}>
                  {task.taskName}
                </p>
                <p className="text-xs text-gray-500">{task.description}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400">
              {new Date(task.dueDate).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskProgress;