const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/guests', require('./routes/guestRoutes'));
app.use('/api/wedding', require('./routes/weddingRoutes'));
app.use('/api/expenses', require('./routes/expenseRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));

app.get('/', (req, res) => {
  res.send('WeddingTrack API is running...');
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));