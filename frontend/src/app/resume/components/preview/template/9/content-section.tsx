'use client'

import React from "react";
import CommonSection from "./ui/common-section";
import {BasicModuleProps} from "@/app/resume/components/preview/types";

const ContentSection: React.FC<BasicModuleProps> = ({ config, module }) => {
  return (
      <CommonSection config={config} module={module}>
        <div
          style={{
            padding: `0px`,
            wordBreak: `break-all`,
          }}
          dangerouslySetInnerHTML={{ __html: module.content! }}
        />
      </CommonSection>
  )
};

export default ContentSection;
