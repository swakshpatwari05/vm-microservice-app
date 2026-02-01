const mongoose = require('mongoose');

const connectMusicDB = async () => {
  try {
    const conn = mongoose.createConnection(process.env.MUSIC_DB_URI || 'mongodb://192.168.56.103:27017/musicDB');
    
    conn.on('connected', () => {
      console.log(`Music MongoDB Connected: ${conn.host}`);
    });
    
    conn.on('error', (error) => {
      console.error(`Music DB connection error: ${error.message}`);
    });
    
    return conn;
  } catch (error) {
    console.error(`Error connecting to Music DB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectMusicDB;
