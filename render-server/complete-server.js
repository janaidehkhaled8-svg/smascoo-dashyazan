// Complete Be-Care Server for Render
// This server handles all SMASCO data collection

const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');

require('dotenv').config();

const app = express();
const httpServer = http.createServer(app);

// CORS configuration
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:3000",
  "http://localhost:3000",
  process.env.VERCEL_URL || "https://*.vercel.app"
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin) || 
        origin.includes('.vercel.app') || 
        origin.includes('localhost')) {
      return callback(null, true);
    }
    
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Socket.IO setup
const io = new Server(httpServer, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Database Models
const UserSchema = new mongoose.Schema({
  ip: { type: String, required: true, unique: true },
  data: { type: mongoose.Schema.Types.Mixed, default: {} },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const LocationSchema = new mongoose.Schema({
  ip: { type: String, unique: true, required: true },
  currentPage: { type: String },
  updatedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Location = mongoose.model('Location', LocationSchema);

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('⚡ User connected:', socket.id);
  
  socket.on('loadData', async () => {
    try {
      const users = await User.find({}).lean();
      const locations = await Location.find({}).lean();
      
      socket.emit('initialData', {
        users: users,
        locations: locations
      });
    } catch (error) {
      console.error('Error loading data:', error);
    }
  });

  socket.on('updateLocation', async ({ ip, page }) => {
    try {
      await Location.findOneAndUpdate(
        { ip },
        { currentPage: page, updatedAt: new Date() },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('locationUpdated', { ip, page });
    } catch (error) {
      console.error('Error updating location:', error);
    }
  });

  // Handle all form submissions
  socket.on('submitInfo', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { info: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newInfo', data);
      socket.emit('ackInfo', { success: true });
    } catch (error) {
      console.error('Error saving info:', error);
      socket.emit('ackInfo', { success: false, error: error.message });
    }
  });

  socket.on('submitKhdm', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { khdm: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newKhdm', data);
      socket.emit('ackKhdm', { success: true });
    } catch (error) {
      console.error('Error saving khdm:', error);
      socket.emit('ackKhdm', { success: false, error: error.message });
    }
  });

  socket.on('submitPayment', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { payment: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newPayment', data);
      socket.emit('ackPayment', { success: true });
    } catch (error) {
      console.error('Error saving payment:', error);
      socket.emit('ackPayment', { success: false, error: error.message });
    }
  });

  socket.on('submitOtp', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { otp: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newOtp', data);
      socket.emit('ackOtp', { success: true });
    } catch (error) {
      console.error('Error saving OTP:', error);
      socket.emit('ackOtp', { success: false, error: error.message });
    }
  });

  socket.on('submitPin', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { pin: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newPin', data);
      socket.emit('ackPin', { success: true });
    } catch (error) {
      console.error('Error saving PIN:', error);
      socket.emit('ackPin', { success: false, error: error.message });
    }
  });

  socket.on('submitPhone', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { phone: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newPhone', data);
      socket.emit('ackPhone', { success: true });
    } catch (error) {
      console.error('Error saving phone:', error);
      socket.emit('ackPhone', { success: false, error: error.message });
    }
  });

  socket.on('submitPhoneCode', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { phonecode: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newPhoneCode', data);
      socket.emit('ackPhoneCode', { success: true });
    } catch (error) {
      console.error('Error saving phone code:', error);
      socket.emit('ackPhoneCode', { success: false, error: error.message });
    }
  });

  socket.on('submitVerification', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { verification: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newVerification', data);
      socket.emit('ackVerification', { success: true });
    } catch (error) {
      console.error('Error saving verification:', error);
      socket.emit('ackVerification', { success: false, error: error.message });
    }
  });

  socket.on('submitNafad', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { nafad: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newNafad', data);
      socket.emit('ackNafad', { success: true });
    } catch (error) {
      console.error('Error saving nafad:', error);
      socket.emit('ackNafad', { success: false, error: error.message });
    }
  });

  socket.on('submitNafadBasmah', async (data) => {
    try {
      await User.findOneAndUpdate(
        { ip: data.ip },
        { 
          data: { nafadBasmah: data },
          updatedAt: new Date()
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      
      io.emit('newNafadBasmah', data);
      socket.emit('ackNafadBasmah', { success: true });
    } catch (error) {
      console.error('Error saving nafad basmah:', error);
      socket.emit('ackNafadBasmah', { success: false, error: error.message });
    }
  });

  socket.on('disconnect', () => {
    console.log('⚡ User disconnected:', socket.id);
  });
});

// REST API Endpoints

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    uptime: process.uptime()
  });
});

// Get all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find({}).lean();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific user
app.get('/api/users/:ip', async (req, res) => {
  try {
    const user = await User.findOne({ ip: req.params.ip }).lean();
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete user
app.delete('/api/users/:ip', async (req, res) => {
  try {
    await User.deleteOne({ ip: req.params.ip });
    await Location.deleteOne({ ip: req.params.ip });
    
    io.emit('userDeleted', { ip: req.params.ip });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get locations
app.get('/api/locations', async (req, res) => {
  try {
    const locations = await Location.find({}).lean();
    res.json(locations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get stats
app.get('/api/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const newUsersToday = await User.countDocuments({
      createdAt: { $gte: today }
    });
    
    const usersWithPayment = await User.countDocuments({
      'data.payment': { $exists: true }
    });
    
    res.json({
      totalUsers,
      newUsersToday,
      usersWithPayment,
      activeUsers: io.engine.clientsCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// Start server
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 SMASCO Server running on port ${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📊 Socket.IO enabled`);
  console.log(`🗄️ MongoDB ready`);
});

module.exports = { app, httpServer, io };