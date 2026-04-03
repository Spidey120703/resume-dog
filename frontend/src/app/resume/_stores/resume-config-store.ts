import {create} from "zustand/react";
import dayjs from "dayjs";

export interface ResumeConfig {
  color: string;
  padding: number;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  fileName: string;
  template: number;
}

export interface ResumeConfigStore {
  config: ResumeConfig;
  setConfig: (config: ResumeConfig) => void;
  setConfigByFieldName: <K extends keyof ResumeConfig>(fieldName: K, val: ResumeConfig[K]) => void;
}

export const useResumeConfigStore = create<ResumeConfigStore>((set) => ({
  config: null,
  setConfig: (config: ResumeConfig) => {
    set(() => ({
      config,
    }))
  },
  setConfigByFieldName: <K extends keyof ResumeConfig>(prop: K, val: ResumeConfig[K]) => {
    set((state) => ({
      config: { ...state.config, [prop]: val }
    }));
  }
}));

export const newResumeConfig = (): ResumeConfig => ({
  color: '#3978a3',
  padding: 20,
  fontSize: 14,
  lineHeight: 28,
  letterSpacing: 0,
  fileName: `简历_${dayjs().valueOf()}`,
  template: 8
})
