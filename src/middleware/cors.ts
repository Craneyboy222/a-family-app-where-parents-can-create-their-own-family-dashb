import cors from 'cors';

export const corsConfig = cors({
  origin: ['https://yourdomain.com', 'https://anothertrusteddomain.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});