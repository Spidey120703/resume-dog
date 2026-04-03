import { JwtRequest } from "../../lib/token";
import { prisma } from "../../lib/prisma";
import { ApiError } from "../../lib/errors";
import { ApiResponse } from "../../lib/responses";
import { RequestHandler } from "express";
import { QueryByIDSchema } from "../../lib/schema";

export const getHandler: RequestHandler = async (req: JwtRequest, res) => {
  const result = QueryByIDSchema.safeParse(req.params);
  if (!result.success) {
    throw new ApiError('参数无效', 400);
  }
  const { id } = result.data;

  const resume = await prisma.resume.findFirst({
    where: {
      id,
      authorId: req.jwtPayload?.userId
    },
    orderBy: { updateAt: 'desc' }
  });
  if (!resume) {
    throw new ApiError('未找到简历', 404)
  }
  res.json(new ApiResponse({ message: '查询成功', data: resume }));
};

export const getLatestHandler: RequestHandler = async (req: JwtRequest, res) => {
  const resume = await prisma.resume.findFirst({
    where: {
      authorId: req.jwtPayload?.userId
    },
    orderBy: { updateAt: 'desc' }
  });
  if (!resume) {
    throw new ApiError('未找到简历', 404)
  }
  res.json(new ApiResponse({ message: '查询成功', data: resume }));
};
