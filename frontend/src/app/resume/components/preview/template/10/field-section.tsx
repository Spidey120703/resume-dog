'use client'

import React from "react";
import CommonSection from "./ui/common-section";
import MetaSection from "./ui/meta-section";
import {ResumeField} from "@/app/resume/components/types";
import {BasicModuleProps} from "@/app/resume/components/preview/types";

const FieldSection: React.FC<BasicModuleProps> = ({ config, module }) => {
  const children = module.items.map((item: ResumeField) => (
      <div
        key={item.key}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          width: item.width,
        }}
      >
        <span style={{whiteSpace: 'nowrap'}}>
          <span
            style={{
              minWidth: '60px',
              display: 'inline-flex',
              justifyContent: 'space-between',
            }}
          >{ [...item.label].map((ch, i) => <span key={i}>{ch}</span>) }</span>：
        </span>
        <span
          style={{
            fontSize: `${config.fontSize}px`,
            lineHeight: `${config.lineHeight}px`,
            letterSpacing: `${config.letterSpacing}px`,
            flex: `1 1 0%`,
          }}>{ item.value }</span>
      </div>
  ))

  if (module.meta) {
    return <MetaSection config={config} module={module}>{children}</MetaSection>
  }

  return <CommonSection config={config} module={module}>{children}</CommonSection>
};

export default FieldSection;
