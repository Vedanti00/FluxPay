import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import connectDB from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';

const app = express();
app.use(cors());
connectDB();

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send("FluxPay Backend is running");
});

app.use("/api/auth", authRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Swagger Docs available at http://localhost:${port}/api-docs`);
})