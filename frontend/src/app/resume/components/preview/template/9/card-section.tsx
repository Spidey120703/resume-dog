'use client'

import React from "react";
import CommonSection from "./ui/common-section";
import {ResumeCard} from "@/app/resume/components/types";
import {BasicModuleProps} from "@/app/resume/components/preview/types";

const CardSection: React.FC<BasicModuleProps> = ({ config, module }) => {
  return (
      <CommonSection config={config} module={module}>
        {
          module.items.map((item: ResumeCard) => (
            <div key={item.key}>
              <div
                style={{
                  position: `relative`,
                  display: `flex`,
                  flexFlow: `wrap`,
                  fontWeight: `700`,
                  justifyContent: `space-between`,
                  height: `28px`,
                  lineHeight: `28px`,
                  marginBottom: `10px`,
                  color: `rgb(57, 120, 163)`,
                }}
              >
                <div>
                  <span>{ item.startTime }</span>
                  &nbsp;~&nbsp;
                  <span>{ item.endTime }</span>
                </div>
                <div
                  style={{
                    lineHeight: `1`,
                    position: `absolute`,
                    left: `50%`,
                    top: `50%`,
                    transform: `translate(-50%, -50%)`,
                  }}>{ item.title }</div>
                <div>{ item.subtitle }</div>
              </div>
              <div
                style={{
                  padding: `0px`,
                  wordBreak: `break-all`,
                }}
                dangerouslySetInnerHTML={{ __html: item.content }}
              />
            </div>
          ))
        }
      </CommonSection>
  )
};

export default CardSection;
