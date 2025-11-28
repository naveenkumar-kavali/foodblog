const mongoose = require('mongoose');


module.exports = async function connectDB() {
try {
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/food-blog';
await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
console.log('MongoDB connected');
} catch (err) {
console.error('MongoDB connection error:', err.message);
process.exit(1);
}
};