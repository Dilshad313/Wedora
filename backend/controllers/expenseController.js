const Expense = require('../models/Expense');

const getExpenses = async (req, res) => {
  const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  res.json({ expenses, total });
};

const createExpense = async (req, res) => {
  const { title, amount, category, date } = req.body;

  const expense = await Expense.create({
    user: req.user._id,
    title,
    amount,
    category,
    date,
  });

  res.status(201).json(expense);
};

const updateExpense = async (req, res) => {
  const expense = await Expense.findById(req.params.id);

  if (expense && expense.user.toString() === req.user._id.toString()) {
    expense.title = req.body.title || expense.title;
    expense.amount = req.body.amount || expense.amount;
    expense.category = req.body.category || expense.category;
    expense.date = req.body.date || expense.date;

    const updatedExpense = await expense.save();
    res.json(updatedExpense);
  } else {
    res.status(404).json({ message: 'Expense not found' });
  }
};

const deleteExpense = async (req, res) => {
  const expense = await Expense.findById(req.params.id);

  if (expense && expense.user.toString() === req.user._id.toString()) {
    await expense.deleteOne();
    res.json({ message: 'Expense removed' });
  } else {
    res.status(404).json({ message: 'Expense not found' });
  }
};

const getExpensesByCategory = async (req, res) => {
  const expenses = await Expense.find({ user: req.user._id });
  const categoryMap = {};

  expenses.forEach(expense => {
    if (!categoryMap[expense.category]) {
      categoryMap[expense.category] = 0;
    }
    categoryMap[expense.category] += expense.amount;
  });

  const chartData = Object.keys(categoryMap).map(category => ({
    category,
    amount: categoryMap[category],
  }));

  res.json(chartData);
};

module.exports = {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getExpensesByCategory,
};