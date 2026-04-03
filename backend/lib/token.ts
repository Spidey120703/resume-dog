import jwt from 'jsonwebtoken'
import {Request, Response, NextFunction} from "express";
import { ParamsDictionary, Query } from "express-serve-static-core";

import {ApiError} from "./errors";

export type JwtRequest<
    P = ParamsDictionary,
    ResBody = any,
    ReqBody = any,
    ReqQuery = Query,
    Locals extends Record<string, any> = Record<string, any>
> = Request<P, ResBody, ReqBody, ReqQuery, Locals> & { jwtPayload?: Record<string, any> }

const getSecret = () => process.env.JWT_SECRET as string || '01234567890123456789012345678901'

export const generateToken = (userId: number) => {
  return jwt.sign(
      { userId },
      getSecret(),
      {}
  )
}

export const authenticationHandler = (req: JwtRequest, res: Response, next: NextFunction) => {
  const authorization = req.header('Authorization');
  if (!authorization) {
    throw new ApiError('访问未授权', 401)
  }

  if (!authorization.startsWith('Bearer ')) {
    throw new ApiError("令牌无效", 403)
  }

  const token = authorization.split(' ')[1];
  if (!token) {
    throw new ApiError('空令牌', 403)
  }

  jwt.verify(token, getSecret(), (err, decoded) => {
    if (err) {
      throw new ApiError('拒绝访问', 403)
    }
    req.jwtPayload = decoded as Record<string, any>;
  })

  next()
}
