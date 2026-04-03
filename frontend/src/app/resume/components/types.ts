import {v4 as uuid} from 'uuid';
import dayjs from "dayjs";

export enum ResumeModuleType {
  FIELD='field',
  CONTENT='content',
  CARD='card',
}

export enum ResumeFieldWidth {
  FULL='100%',
  HALF='50%',
  THIRD='33.3333%',
}

export interface ResumeField {
  key: string;
  label: string;
  value: string;
  width: ResumeFieldWidth;
}

export interface ResumeCard {
  key: string;
  startTime: string;
  endTime: string;
  title: string;
  subtitle: string;
  content: string;
}

export type ResumeModuleItem = ResumeField | ResumeCard;

export interface ResumeModule {
  key: string;
  name: string;
  enabled: boolean;
  type: ResumeModuleType;
  content?: string;
  items?: ResumeModuleItem[];
  meta?: any;
}

export const newResumeFieldItem: () => ResumeField = () => ({
  key: uuid(),
  label: '标题',
  value: '内容',
  width: ResumeFieldWidth.HALF,
})

export const newResumeCardItem: () => ResumeCard = () => ({
  key: uuid(),
  startTime: dayjs().format('YYYY-MM-DD'),
  endTime: dayjs().format('YYYY-MM-DD'),
  title: '标题',
  subtitle: '副标题',
  content: '内容',
})

export const newResumeField = (): ResumeModule => ({
  key: uuid(),
  name: "个人信息",
  enabled: true,
  type: ResumeModuleType.FIELD,
  items: [newResumeFieldItem()],
})

export const newResumeCard = (): ResumeModule => ({
  key: uuid(),
  name: "个人经历",
  enabled: true,
  type: ResumeModuleType.CARD,
  items: [newResumeCardItem()],
})

export const newResumeContent = (): ResumeModule => ({
  key: uuid(),
  name: "个人说明",
  enabled: true,
  type: ResumeModuleType.CONTENT,
  content: '这里是内容',
})
