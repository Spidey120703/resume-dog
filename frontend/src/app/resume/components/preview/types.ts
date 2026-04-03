import {ResumeModule} from "@/app/resume/components/types";
import {ResumeConfig} from "@/app/resume/_stores/resume-config-store";
import React from "react";

export interface BasicModuleProps {
  config: ResumeConfig;
  module: ResumeModule;
}

export interface ModuleProps extends BasicModuleProps {
  children: React.ReactNode;
}

export interface TemplateRootProps {
  config: ResumeConfig;
  modules: ResumeModule[];
}

export type TemplateRootFC = React.FC<TemplateRootProps>
