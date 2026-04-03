import type {RequestHandler, Response, NextFunction} from "express";
import * as z from 'zod';
import puppeteer, {Browser, Page, PDFOptions} from "puppeteer";
import {ApiError} from '../lib/errors';
import {JwtRequest} from "../lib/token";

const VIEWPORT_WIDTH = 820;
const VIEWPORT_HEIGHT = 1160;

let browser: Browser | null = null;
puppeteer.launch().then((b: Browser) => {
  browser = b;
});

const getPdfData = async (html: string, format: string): Promise<Uint8Array> => {
  if (!browser) {
    throw new Error('Headless browser has not been launched yet. Please try again later.');
  }

  const page: Page = await browser.newPage();
  await page.setBypassCSP(true);
  await page.setViewport({ width: VIEWPORT_WIDTH, height: VIEWPORT_HEIGHT });
  await page.setContent(html, { waitUntil: 'networkidle0' });

  const option: PDFOptions = {
    printBackground: true,
    waitForFonts: true,
  }

  switch (format) {
    default:
    case 'dynamic':
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      option.width = `${VIEWPORT_WIDTH}px`;
      option.height = `${height}px`;
      break;
    case 'A4':
      option.format = 'A4';
      break
  }
  return await page.pdf(option)
}

const ExportSchema = z.object({
  html: z.string().min(8),
  filename: z.string().min(1),
  format: z.enum(['A4', 'dynamic'])
});

export const exportHandler: RequestHandler = async (req: JwtRequest, res: Response, next: NextFunction) => {
  const result = ExportSchema.safeParse(req.body)
  if (!result.success) {
    throw new ApiError('请求无效', 400);
  }
  const { filename, html, format } = result.data;

  try {
    const data: Uint8Array = await getPdfData(html, format);
    res.type('application/pdf');
    res.attachment(filename + '.pdf');
    res.send(Buffer.from(data));
  } catch (e) {
    throw new ApiError((e as Error).message)
  }
}
