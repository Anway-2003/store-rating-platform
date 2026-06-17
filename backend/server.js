const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json()); 

// Import Routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes'); 
const storeRoutes = require('./routes/storeRoutes'); 

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);   

app.use('/api/stores', storeRoutes);  

app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Express backend is live and breathing.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});