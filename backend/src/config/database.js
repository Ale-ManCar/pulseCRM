const mongoose = require('mongoose');

const connectDatabase = async () => {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    throw new Error('La variable de entorno MONGODB_URI es obligatoria.');
  }

  await mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
  });
};

module.exports = connectDatabase;