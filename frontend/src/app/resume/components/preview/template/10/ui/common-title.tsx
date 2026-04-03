import React from "react";
import {BasicModuleProps} from "@/app/resume/components/preview/types";
import Color from "color";

const CommonTitle: React.FC<BasicModuleProps> = ({config, module}) => (
    <div
      style={{
        width: `100%`,
        height: `28px`,
        position: `relative`,
      }}
    >
      <div
        style={{
          fontSize: `${config.fontSize + 1}px`,
          color: Color(config.color).isDark() ? `white` : `black`,
          padding: `0px 20px`,
          position: `absolute`,
          left: `0px`,
          top: `0px`,
          height: `28px`,
          lineHeight: `28px`,
          zIndex: `2`,
          fontWeight: `700`,
          background: config.color,
        }}
      >{ module.name }</div>
      <div style={{ opacity: 0.2, height: `28px`, background: config.color }} />
    </div>
);

export default CommonTitle;
