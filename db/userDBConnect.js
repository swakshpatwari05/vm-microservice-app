const mongoose = require('mongoose');

const connectUserDB = async () => {
  try {
    const conn = mongoose.createConnection(process.env.USER_DB_URI || 'mongodb://192.168.56.102:27017/userDB');
    
    conn.on('connected', () => {
      console.log(`User MongoDB Connected: ${conn.host}`);
    });
    
    conn.on('error', (error) => {
      console.error(`User DB connection error: ${error.message}`);
    });
    
    return conn;
  } catch (error) {
    console.error(`Error connecting to User DB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectUserDB;
