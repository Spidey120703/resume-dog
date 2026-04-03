import type {ErrorRequestHandler} from "express";
import {ApiResponse} from './responses';
import type {RequestHandler} from "express-serve-static-core";
import * as z from 'zod';

export class ApiError extends Error {
  code: number = 500;

  constructor(message: string, code: number = 500) {
    super(message);
    this.code = code;
  }
}

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (!err) {
    next();
    return;
  }
  res
    .status(z.int().default(500).safeParse(err.code).data!)
    .json(new ApiResponse({code: err.code || 500, message: err.message}));
}

export const defaultHandler: RequestHandler = (req, res, next) => {
  throw new ApiError(`Cannot ${req.method} '${req.path}'`, 404);
}
