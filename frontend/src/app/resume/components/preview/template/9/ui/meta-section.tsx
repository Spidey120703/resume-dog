'use client'

import React from "react";
import Color from "color";
import AvatarPreview from "@/app/resume/components/preview/template/components/avatar-preview";
import {ModuleProps} from "@/app/resume/components/preview/types";

const MetaSection: React.FC<ModuleProps> = ({config, module, children}) => (
    <div>
      <div
          style={{
            padding: `${config.padding}px ${config.padding}px 30px`,
            background: `${config.color}`,
            color: Color(config.color).isDark() ? `white` : `black`,
            fontWeight: `bold`,
            position: `relative`,
            marginBottom: `20px`,
          }}
      >
        <h1 style={{
          fontSize: `25px`,
          lineHeight: `32px`,
          textAlign: `left`,
        }}>{module.meta.title}</h1>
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
        <div style={{
          display: `block`,
          height: `30px`,
          position: `absolute`,
          left: `0px`,
          width: `100%`,
          bottom: `-1px`,
          borderColor: `transparent rgb(255, 255, 255) rgb(255, 255, 255) transparent`,
          borderWidth: `30px 820px 0px 0px`,
          borderStyle: `solid`,
        }} />
      </div>
    </div>
)

export default MetaSection;
