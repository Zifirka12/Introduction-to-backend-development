import dotenv from 'dotenv';
import app from './app.js';
import { connectDatabase } from './config/db.js';

dotenv.config();

const host = '127.0.0.1';
const port = Number(process.env.PORT) || 3005;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error('MONGODB_URI is required in .env');
}

connectDatabase(mongoUri)
  .then(() => {
    app.listen(port, host, () => {
      console.log(`Server is running at http://${host}:${port}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });
