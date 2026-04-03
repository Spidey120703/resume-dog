'use client'

import React from "react";
import AvatarPreview from "@/app/resume/components/preview/template/components/avatar-preview";
import CommonTitle from "@/app/resume/components/preview/template/10/ui/common-title";
import {ModuleProps} from "@/app/resume/components/preview/types";
import Color from "color";

const MetaSection: React.FC<ModuleProps> = ({config, module, children}) => (
    <>
      <h1 style={{
        fontSize: `25px`,
        lineHeight: `36px`,
        fontWeight: `normal`,
        textAlign: `center`,
        margin: `0px 0px 20px`,
        color: Color(config.color).isDark() ? config.color : Color(config.color).darken(.3).string(),
      }}>{module.meta.title}</h1>
      <div>
        <CommonTitle config={config} module={module} />
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{flex: `1 1 0%`}}>
            <div style={{padding: '10px'}}>{children}</div>
          </div>
          { module.meta.enabled &&
            <div
              style={{
                minWidth: `100px`,
                minHeight: `122px`,
                width: `110px`,
                height: `122px`,
                display: `block`,
              }}
            >
              <AvatarPreview url={module.meta.avatar} />
            </div>
          }
        </div>
      </div>
    </>
)

export default MetaSection;
