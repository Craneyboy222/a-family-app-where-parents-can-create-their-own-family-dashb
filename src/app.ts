import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { json, urlencoded } from 'body-parser';

const app = express();

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(cookieParser());

// Add your routes here

export default app;
