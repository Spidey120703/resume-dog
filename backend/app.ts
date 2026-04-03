import express from 'express';
import logger from 'morgan';

import indexRouter from './routes/index';
import authRouter from './routes/auth';
import userRouter from './routes/user';
import resumeRouter from './routes/resume';
import {defaultHandler, errorHandler} from './lib/errors';
import {authenticationHandler} from "./lib/token";
import {exportHandler} from "./routes/export";

const app = express();

app.use(logger('dev'));
app.use(express.json({ limit: '1gb' }));
app.use(express.urlencoded({ limit: '1gb', extended: true }));

const publicRouter = express.Router();
const protectedRouter = express.Router();
protectedRouter.use(authenticationHandler);

publicRouter.use('/', indexRouter);
publicRouter.use('/auth', authRouter);
publicRouter.post('/export', exportHandler);
protectedRouter.use('/user', userRouter);
protectedRouter.use('/resume', resumeRouter);

app.use(publicRouter);
app.use(protectedRouter);
app.use(defaultHandler);
app.use(errorHandler);

export default app;
