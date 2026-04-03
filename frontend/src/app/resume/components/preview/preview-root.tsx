'use client'

import React from "react";
import {useResumeConfigStore} from "@/app/resume/_stores/resume-config-store";
import {useResumeFormDataStore} from "@/app/resume/_stores/resume-form-data-store";
import {useExportService} from "@/app/resume/components/export-service";
import {TemplateRootFC} from "@/app/resume/components/preview/types";
import {ViewportWidth} from "@/app/resume/components/a4";
import {TemplateRoots} from "@/app/resume/components/preview/template";

/**
 * 这两个参数是预留给预览组件
 */
export interface PreviewRootProps {
  previewOnly?: boolean;
  TemplateRoot?: TemplateRootFC;
}

const PreviewRoot: React.FC<PreviewRootProps> = ({ previewOnly, TemplateRoot }) => {
  const defaultRef = React.useRef<HTMLDivElement>(null);
  const service = useExportService();
  const config = useResumeConfigStore((store) => store.config);
  const dataSource = useResumeFormDataStore((store) => store.resumeFormData);

  if (!TemplateRoot) {
    TemplateRoot = TemplateRoots[config.template ?? 8];
  }

  return (
      <div
        ref={!previewOnly ? service.rootRef : defaultRef}
        style={{
          fontFamily: 'Alibaba PuHuiTi',
          width: `${ViewportWidth}px`,
          fontSize: `${config.fontSize}px`,
          lineHeight: `${config.lineHeight}px`,
          letterSpacing: `${config.letterSpacing}px`,
          wordBreak: 'break-all',
        }}
      >
        <TemplateRoot config={config} modules={dataSource} />
      </div>
  )
}

export default PreviewRoot;
