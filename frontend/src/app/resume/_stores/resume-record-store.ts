import {create} from "zustand/react";
import {immer} from "zustand/middleware/immer";
import {getResume, getResumeById} from "@/app/_api/resume";
import {ResumeConfig} from "@/app/resume/_stores/resume-config-store";
import {ResumeModule} from "@/app/resume/components/types";
import type { AxiosResponse } from 'axios';
import {ApiResponse} from "@/app/_api/types";
import {createJSONStorage, persist} from "zustand/middleware";

export interface ResumeEntity {
  id?: number;
  name?: string;
  json: {
    config: ResumeConfig;
    resume: ResumeModule[];
  }
}

export interface ResumeRecordStore {
  data: ResumeEntity;
  setData: (data: Partial<ResumeEntity>) => void;
  loadData: (id?: number) => Promise<ResumeEntity>;
}

export const useResumeRecordStore = create<ResumeRecordStore>()(
    persist(
      immer((set) => ({
        data: null,
        setData: (data: ResumeEntity) => {
          set((state) => {
            state.data = data;
          })
        },
        loadData: async (id?: number) => {
          let response: AxiosResponse<ApiResponse<ResumeEntity>>;
          try {
            if (id === null || id === undefined) {
              response = await getResume();
            } else {
              response = await getResumeById(id);
            }
          } catch (error) {
            // return Promise.reject(error);
          }
          set((state) => {
            state.data = response?.data?.data ?? null;
          });
          return response?.data?.data;
        }
      })),
      {
        name: 'resume-state',
        storage: createJSONStorage(() => sessionStorage),
        partialize: (state) => ({ data: state.data }),
      }
    )
);
