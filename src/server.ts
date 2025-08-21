import app from './app';
import http from 'http';
import { Server } from 'socket.io';
import { config } from 'dotenv';

config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  }
});

io.on('connection', (socket) => {
  console.log('New WebSocket connection');
  // Handle socket events here
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});