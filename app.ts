import dotenv from 'dotenv';
import Server from './models/server';

// Configurar .Env
dotenv.config();

const server = new Server();

server.listen();