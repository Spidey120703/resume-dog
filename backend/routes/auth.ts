import express from "express";
import * as z from 'zod';
import { prisma } from '../lib/prisma'
import { ApiError } from "../lib/errors";
import bcrypt from 'bcryptjs';
import {ApiResponse} from "../lib/responses";
import { generateToken } from "../lib/token";

const router = express.Router();

const SignSchema = z.object({
  username: z.string(),
  password: z.string()
})

router.post('/sign-in', async (req, res, next) => {
  const result = SignSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError('登录无效', 400);
  }
  const {username, password} = result.data;

  const user = await prisma.user.findUnique({
    where: {username}
  });

  if (!user) {
    throw new ApiError('用户不存在', 404);
  }

  if (!bcrypt.compareSync(password, user.password)) {
    throw new ApiError('密码错误', 401);
  }

  res.json(new ApiResponse({
    message: '登录成功',
    data: generateToken(user.id),
  }));
});

router.put('/sign-up', async (req, res, next) => {
  const result = SignSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError('注册无效', 400);
  }
  const {username, password} = result.data;

  const searched = await prisma.user.findUnique({
    where: {username}
  });

  if (searched) {
    throw new ApiError('用户已存在', 409);
  }

  await prisma.user.create({
    data: {
      username,
      password: bcrypt.hashSync(password)
    }
  });

  res.status(201).json(new ApiResponse({
    code: 201,
    message: '注册成功',
  }));
});

router.post('/forgot-password', async (req, res, next) => {
  const result = SignSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError('重置无效', 400);
  }
  const {username, password} = result.data;

  const user = await prisma.user.findUnique({
    where: {username}
  });

  if (!user) {
    throw new ApiError('用户不存在', 404);
  }

  await prisma.user.update({
    data: {
      password: bcrypt.hashSync(password)
    },
    where: { username }
  });

  res.json(new ApiResponse({ message: '密码重置成功' }));
})

export default router;
