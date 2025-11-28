require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');
const path = require('path');





const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/post');


const app = express();

connectDB();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));


app.use(helmet({
  crossOriginResourcePolicy: false, // allow images to load from other origins
}));


app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
// ✅ serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));



app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);


app.get('/', (req, res) => res.send('Food Blog API is running'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));