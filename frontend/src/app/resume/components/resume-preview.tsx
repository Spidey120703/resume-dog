'use client'

import React, {useEffect} from "react";
import SimpleBar from "simplebar-react";
import SimpleBarCore from "simplebar-core";
import 'simplebar-react/dist/simplebar.min.css';
import ShadowContainer from "@/app/components/shadow-container";
import PreviewRoot from "@/app/resume/components/preview/preview-root";
import {ViewportWidth, A4ScaledHeight, PageSeparatorHeight} from './a4'
import {useGlobalStyleSheet} from "@/app/lib/html";

const ResumePreview: React.FC = () => {
  const simpleBarRef = React.useRef<SimpleBarCore>();
  const [viewportHeight, setViewportHeight] = React.useState(0);
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      if (!entries.length) return;
      setViewportHeight(entries[0].contentRect.height);
    });
    observer.observe(simpleBarRef.current.contentEl);
  }, [ simpleBarRef.current ]);

  const [innerStyle, setInnerStyle] = React.useState<string>(``);

  useEffect(() => {
    const style = useGlobalStyleSheet();
    setInnerStyle(style);
  }, []);


  return (
      <div
        className="bg-white shadow-sm h-100%"
        style={{ width: `${ViewportWidth}px` }}
      >
        <SimpleBar ref={simpleBarRef} className="relative" style={{ height: '100%' }}>
          {
            Array.from({ length: Math.ceil(viewportHeight / A4ScaledHeight) })
              .map((_, i) => (
                  <div
                    key={i}
                    className="absolute z-1 inset-x-0 border-b-1 border-b-gray-400 text-right opacity-50 pointer-events-none"
                    style={{
                      height: `${PageSeparatorHeight}px`,
                      top: `${Math.min(viewportHeight, (i + 1) * A4ScaledHeight - PageSeparatorHeight)}px`,
                      transition: `top 100ms`
                    }}
                  >
                    <span className="px-3">第 {i + 1} 页</span>
                  </div>
                )
              )
          }
          <ShadowContainer>
            <style>{ innerStyle }</style>
            <PreviewRoot />
          </ShadowContainer>
        </SimpleBar>
      </div>
  )
}

export default ResumePreview;
