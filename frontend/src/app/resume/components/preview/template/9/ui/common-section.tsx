'use client'

import React from "react";
import {ModuleProps} from "@/app/resume/components/preview/types";

const CommonSection: React.FC<ModuleProps> = ({config, module, children}) => (
    <div>
      <div
        style={{
          paddingLeft: `${config.padding}px`,
          paddingRight: `${config.padding}px`,
        }}
      >
        <div style={{
          width: '100%',
          height: `${config.lineHeight}px`,
          fontWeight: `bold`,
          fontSize: `${config.fontSize + 4}px`,
        }}>{ module.name }</div>
        <div style={{padding: '10px'}}>{children}</div>
      </div>
    </div>
)

export default CommonSection;
