import type {RequestHandler} from "express";
import * as z from "zod";
import {ApiError} from "../../lib/errors";
import {prisma} from "../../lib/prisma";
import { JwtRequest } from "../../lib/token";
import {ApiResponse} from "../../lib/responses";
import {QueryByIDSchema} from "../../lib/schema";

const SaveResumeDataSchema = z.object({
  config: z.record(z.string(), z.any()),
  resume: z.array(z.record(z.string(), z.any())),
})

export const createHandler: RequestHandler = async (req: JwtRequest, res, next) => {
  // 验证请求体
  const result = SaveResumeDataSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError('请求体无效', 400);
  }
  const { config, resume } = result.data;

  await prisma.resume.create({
    data: {
      json: {config, resume},
      author: {
        connect: {
          id: req.jwtPayload?.userId
        }
      }
    }
  });

  res.json(new ApiResponse({ message: '保存成功', code: 201 }));
}

export const updateHandler: RequestHandler = async (req: JwtRequest, res, next) => {
  // 验证路径参数
  const paramsResult = QueryByIDSchema.safeParse(req.params);
  if (!paramsResult.success) {
    throw new ApiError('参数无效', 400);
  }
  const { id: resumeId } = paramsResult.data;

  // 验证请求体
  const bodyResult = SaveResumeDataSchema.safeParse(req.body);
  if (!bodyResult.success) {
    throw new ApiError('请求体无效', 400);
  }
  const { config, resume } = bodyResult.data;

  try {
    await prisma.resume.update({
      data: {
        json: {config, resume},
        updateAt: new Date()
      },
      where: {
        id: resumeId
      }
    });
  } catch (e) {
    await prisma.resume.create({
      data: {
        json: {config, resume},
        author: {
          connect: {
            id: req.jwtPayload?.userId
          }
        }
      }
    });
    throw new ApiError('未找到简历，自动创建成功', 201);
  }

  res.json(new ApiResponse({ message: '保存成功' }));
}

