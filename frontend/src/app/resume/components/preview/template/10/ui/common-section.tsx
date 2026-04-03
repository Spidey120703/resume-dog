'use client'

import React from "react";
import CommonTitle from "./common-title";
import {ModuleProps} from "@/app/resume/components/preview/types";

const CommonSection: React.FC<ModuleProps> = ({config, module, children}) => (
    <div>
      <CommonTitle config={config} module={module} />
      <div style={{padding: `10px`}}>{children}</div>
    </div>
)

export default CommonSection;
