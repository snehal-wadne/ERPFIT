const app = require('./app');
const config = require('./config/env');
const { initDatabase } = require('./config/db');

const startServer = async () => {
  try {
    // Attempt database initialization
    await initDatabase();

    // Start listening for incoming HTTP requests
    app.listen(config.PORT, () => {
      console.log('====================================================');
      console.log(`  Flora Institute of Technology, Pune`);
      console.log(`  College Administrative System (CAS) Backend Server`);
      console.log(`  Running on: http://localhost:${config.PORT}`);
      console.log(`  Health check: http://localhost:${config.PORT}/api/health`);
      console.log(`  Environment: ${config.NODE_ENV}`);
      console.log('====================================================');
    });
  } catch (error) {
    console.error('[Fatal Startup Error]:', error);
    process.exit(1);
  }
};

startServer();
