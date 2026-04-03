'use client'

import React from "react";
import {ResumeModuleType} from "@/app/resume/components/types";
import FieldSection from "./field-section";
import CardSection from "./card-section";
import ContentSection from "./content-section";
import {TemplateRootFC} from "@/app/resume/components/preview/types";

const TemplateRoot: TemplateRootFC = ({ config, modules }) => {
  return (
      <div style={{ padding: `${config.padding}px` }}>
        {
          modules.map((module) => (
            <React.Fragment key={module.key}>
              {
                module.enabled && (
                  module.type === ResumeModuleType.FIELD ?
                    <FieldSection config={config} module={module} /> :
                    module.type === ResumeModuleType.CARD ?
                      <CardSection config={config} module={module} /> :
                      <ContentSection config={config} module={module} />
                )
              }
            </React.Fragment>
          ))
        }
      </div>
  )
};

export default TemplateRoot;
