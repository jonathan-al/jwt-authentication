import express, { Router } from 'express';
import dotenv from 'dotenv';
import { userRouter } from './routes/users.routes.js'

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Users Router
app.use('/users', userRouter);

app.listen(3000, () => {
  console.log(`App running on port http://localhost:${process.env.PORT}`);
});