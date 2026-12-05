import express from 'express';
import {connectDB} from './src/config/database.js';
import userRoutes from './src/routes/user.routes.js';
import profileRoutes from './src/routes/profile.routes.js';
import projectRoutes from './src/routes/project.routes.js';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({origin: process.env.FRONTEND_URL}))

app.use('/api', userRoutes);
app.use('/api', profileRoutes);
app.use('/api', projectRoutes);

app.listen(process.env.PORT, async () => {
    await connectDB();
    console.log('Server is running');
});