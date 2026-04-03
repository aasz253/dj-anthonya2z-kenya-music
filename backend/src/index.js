require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const contentRoutes = require('./routes/content');
const streamRoutes = require('./routes/stream');
const paymentRoutes = require('./routes/payments');
const downloadsRoutes = require('./routes/downloads');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB connection
const mongoUri = process.env.MONGODB_URI;
mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.on('connected', () => {
  console.log('MongoDB connected');
});
mongoose.connection.on('error', (err) => {
  console.error('MongoDB error:', err);
});

// Routes
app.use('/auth', authRoutes);
app.use('/contents', contentRoutes);
app.use('/stream', streamRoutes);
app.use('/payments', paymentRoutes);
app.use('/downloads', downloadsRoutes);

// Health check
app.get('/', (req, res) => res.json({ status: 'DJ A2Z Backend Running' }));
// Health check for deployment readiness
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
