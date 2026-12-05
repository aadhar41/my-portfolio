import 'dotenv/config'; // must stay the first import
import app from './app.js';
import { connectDB } from './config/db.js';

const port = process.env.PORT || 5000;

async function start() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set');
  await connectDB(process.env.MONGODB_URI);
  app.listen(port, () => console.log(`API listening on port ${port}`));
}

start().catch((err) => {
  console.error('Startup failed:', err.message);
  process.exit(1);
});
