const express = require('express');
const dotenv = require('dotenv');
const connectUserDB = require('./db/userDBConnect');
const connectMusicDB = require('./db/musicDBConnect');
const userRoutes = require('./routes/userRoutes');
const musicComposerRoutes = require('./routes/musicComposerRoutes');
const errorHandler = require('./middleware/errorMiddleware');
const cors = require('cors');

dotenv.config();

// Initialize Express app
const app = express();

// Database connections
let userDBConnection;
let musicDBConnection;

// Connect to both MongoDB instances
(async () => {
  userDBConnection = await connectUserDB();
  musicDBConnection = await connectMusicDB();
  
  // Store connections in app.locals for access in routes/controllers
  app.locals.userDBConnection = userDBConnection;
  app.locals.musicDBConnection = musicDBConnection;
})();

// Middleware
app.use(express.json()); // Body parser
app.use(cors()); // Enable CORS

// Routes
app.use('/api/users', userRoutes);
app.use('/api/music-composer', musicComposerRoutes);

// Error Handling Middleware
app.use(errorHandler);

// Default Route
app.get('/', (req, res) => {
  res.json({
    message: 'Microservice API is running...',
    architecture: {
      backend: 'VM1 - 192.168.56.101',
      userDB: 'VM2 - 192.168.56.102',
      musicDB: 'VM3 - 192.168.56.103'
    },
    endpoints: {
      users: '/api/users',
      musicComposer: '/api/music-composer'
    }
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
