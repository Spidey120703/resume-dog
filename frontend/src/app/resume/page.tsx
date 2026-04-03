'use client'

import React, {useEffect} from "react";
import Toolbar from "@/app/resume/components/toolbar";
import ResumePanel from "@/app/resume/components/resume-panel";
import ResumePreview from "@/app/resume/components/resume-preview";
import {newResumeFormData, useResumeFormDataStore} from "@/app/resume/_stores/resume-form-data-store";
import {newResumeConfig, useResumeConfigStore} from "@/app/resume/_stores/resume-config-store";
import {useResumeRecordStore} from "@/app/resume/_stores/resume-record-store";
import {ExportService} from "@/app/resume/components/export-service";
import DropService from "@/app/resume/components/drop/drop-service";

const ResumePage: React.FC = () => {

  // 加载简历（最新编辑的简历，后端数据库）
  const resumeData = useResumeRecordStore((state) => state.data);
  const loadResumeData = useResumeRecordStore((state) => state.loadData);

  // 加载简历表单（前端缓存）
  const resumeForm = useResumeFormDataStore((state) => state.resumeFormData)
  const setResumeForm = useResumeFormDataStore((state) => state.setResumeFormData)

  // 加载文档配置（前端缓存）
  const config = useResumeConfigStore((state) => state.config)
  const setConfig = useResumeConfigStore((state) => state.setConfig)

  // 处理默认值的情况，仅在初次加载执行，确保即使匿名状态，数据也不能空
  useEffect(() => {
    if (!config) {
      setConfig(newResumeConfig());
    }
    if (!resumeForm) {
      setResumeForm(newResumeFormData());
    }
  }, []);

  // 尝试加载用户的简历
  useEffect(() => {
    if (resumeData !== null && resumeData !== undefined) {
      setResumeForm(resumeData?.json?.resume ?? newResumeFormData());
      setConfig(resumeData?.json?.config ?? newResumeConfig());
      return;
    }

    loadResumeData()
      .then((data) => {
        setResumeForm(data?.json?.resume ?? newResumeFormData()); // 以防万一，不能为空
        setConfig(data?.json?.config ?? newResumeConfig()); // 以防万一，不能为空
      })
      .catch(() => {});
  }, []);

  return (
      <ExportService>
        <DropService>
          <div className="w-[1280px] h-[calc(100vh-102px)] mx-auto py-3">
            <Toolbar />
            <div className="flex gap-3 flex-1 py-3 h-full">
              <ResumePanel />
              <ResumePreview />
            </div>
          </div>
        </DropService>
      </ExportService>
  )
}

export default ResumePage
