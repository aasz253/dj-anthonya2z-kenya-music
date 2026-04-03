const mongoose = require('mongoose');

const connectDB = async (uri) => {
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('DB connected');
};

module.exports = connectDB;
