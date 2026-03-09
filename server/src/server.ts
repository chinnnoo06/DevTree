
import morgan from 'morgan'
import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import routes from './routes'
import { connectDB } from './config/db';
import { corsOptions } from './config/cors';

const server = express();

connectDB()

server.use(express.json())
server.use(cors(corsOptions))

server.use(morgan('dev'))

server.use('/api', routes)

export default server