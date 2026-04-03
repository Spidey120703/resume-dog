import express from "express";
import * as z from 'zod';
import {prisma} from "../lib/prisma";
import {JwtRequest} from "../lib/token";
import { ApiResponse } from "../lib/responses";
import { ApiError } from "../lib/errors";
import bcrypt from "bcryptjs";

const router = express.Router();

/* GET users listing. */
router.get('', async (req: JwtRequest, res, next) => {
  console.log(req.jwtPayload);
  const user = await prisma.user.findFirst({
    select: {
      username: true,
      password: false,
      createAt: true,
      resumes: false,
      _count: {
        select: { resumes: true },
      }
    },
    where: {id: req.jwtPayload?.userId}
  });
  res.json(new ApiResponse({ message: '查询成功', data: user }));
});

const ChangePasswordSchema = z.object({
  oldPassword: z.string(),
  newPassword: z.string(),
})

router.post('/change-password', async (req: JwtRequest, res) => {
  const result = ChangePasswordSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError('修改失败', 400);
  }
  const { oldPassword, newPassword } = result.data;

  const found = await prisma.user.findFirst({
    select: { password: true },
    where: { id: req.jwtPayload?.userId }
  });

  if (! bcrypt.compareSync(oldPassword, found!.password)) {
    throw new ApiError('原密码错误', 400)
  }

  await prisma.user.update({
    data: {
      password: bcrypt.hashSync(newPassword)
    },
    where: {id: req.jwtPayload?.userId}
  });

  res.json(new ApiResponse({message: '修改成功'}))
});

export default router;
