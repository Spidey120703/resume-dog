import express from 'express';
import { createHandler, updateHandler } from "./save";
import { JwtRequest } from "../../lib/token";
import { prisma } from "../../lib/prisma";
import { ApiError } from "../../lib/errors";
import { ApiResponse } from "../../lib/responses";
import { getHandler, getLatestHandler } from "./get";
import { PaginationSchema } from "../../lib/schema";

const router = express.Router();

router.get('/list', async (req: JwtRequest, res) => {
  const result = PaginationSchema.safeParse(req.query)
  if (!result.success) {
    throw new ApiError('参数无效', 400);
  }
  const { size, page } = result.data;
  const [total, resumes] = await Promise.all([
      prisma.resume.count({
        where: {
          authorId: req.jwtPayload?.userId
        }
      }),
      prisma.resume.findMany({
        where: {
          authorId: req.jwtPayload?.userId
        },
        skip: (page - 1) * size,
        take: size,
      })
  ]);
  res.json(new ApiResponse({
    message: '查询成功',
    data: {
      data: resumes,
      size,
      total: total,
      pages: Math.ceil(total / size),
      page,
    }
  }));
})

router.delete('/:id', async (req: JwtRequest, res) => {
  const { id } = req.params
  if (id === null || id === undefined) {
    throw new ApiError('删除失败', 404);
  }
  await prisma.resume.deleteMany({
    where: {
      id: parseInt(id)
    }
  });
  res.json(new ApiResponse({ message: '删除成功' }));
})

router.get('', getLatestHandler);
router.get('/:id', getHandler);
router.put('', createHandler);
router.post('/:id', updateHandler);

export default router;
