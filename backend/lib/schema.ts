import * as z from "zod";

export const PaginationSchema = z.object({
  size: z.string().transform((val) => parseInt(val, 10)).pipe(z.int()).default(10),
  page: z.string().transform((val) => parseInt(val, 10)).pipe(z.int()).default(1),
});

export const QueryByIDSchema = z.object({
  id: z.string().transform((val) => parseInt(val, 10)).pipe(z.int()),
})
