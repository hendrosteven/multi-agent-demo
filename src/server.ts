import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';

// import { chatRouter } from './routes/chat.routes.js';
import { agentRouter } from './routes/agent.routes.js';
import { apiLimiter } from './middleware/rate-limit.middleware.js';

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));
app.use("/api/agent", apiLimiter); // Apply rate limiting to all API Agent routes

app.get('/', (req, res) => {
    res.json({ message: 'Multi AI Agent' });
});

// app.use('/api/chat', chatRouter);
app.use('/api/agent', agentRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});