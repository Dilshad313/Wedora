const Task = require('../models/Task');

const getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort({ dueDate: 1 });
  const total = tasks.length;
  const completed = tasks.filter(task => task.status === 'Completed').length;
  const progress = total > 0 ? (completed / total) * 100 : 0;

  res.json({ tasks, total, completed, progress });
};

const createTask = async (req, res) => {
  const { taskName, description, dueDate, status } = req.body;

  const task = await Task.create({
    user: req.user._id,
    taskName,
    description,
    dueDate,
    status: status || 'Pending',
  });

  res.status(201).json(task);
};

const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    task.taskName = req.body.taskName || task.taskName;
    task.description = req.body.description || task.description;
    task.dueDate = req.body.dueDate || task.dueDate;
    task.status = req.body.status || task.status;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
};

const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
};

const createDefaultTasks = async (req, res) => {
  const defaultTasks = [
    { taskName: 'Hall Booking', description: 'Book the wedding venue', dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), status: 'Pending' },
    { taskName: 'Catering Booking', description: 'Finalize the caterer', dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), status: 'Pending' },
    { taskName: 'Decoration', description: 'Plan and book decorators', dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), status: 'Pending' },
    { taskName: 'Photography', description: 'Book photographer', dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), status: 'Pending' },
    { taskName: 'Dress Purchase', description: 'Buy wedding dresses', dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), status: 'Pending' },
    { taskName: 'Invitation Distribution', description: 'Send out invitations', dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), status: 'Pending' },
  ];

  for (const taskData of defaultTasks) {
    const existing = await Task.findOne({ user: req.user._id, taskName: taskData.taskName });
    if (!existing) {
      await Task.create({ ...taskData, user: req.user._id });
    }
  }

  res.json({ message: 'Default tasks created' });
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  createDefaultTasks,
};