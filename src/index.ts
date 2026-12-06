import cors from 'cors';
import dotenv from 'dotenv';
import express, { Express, Request, Response } from 'express';
import { connectDB } from './config/db';
import { errorHandler, notFound } from './middleware/errorHandler';
import itemRoutes from './route/item.route';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 4080;

// Built-in & third-party middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (_req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'API is running' });
});

// Routes
app.use('/api/items', itemRoutes);

// Error-handling middleware
app.use(notFound);
app.use(errorHandler);

async function startServer(): Promise<void> {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Failed to start server:', message);
    process.exit(1);
  }
}

startServer();

export default app;
