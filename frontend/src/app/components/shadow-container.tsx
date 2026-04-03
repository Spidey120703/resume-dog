'use client'

import React, {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";

export interface ShadowContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * ShadowDOM 的 React 封装容器
 *
 * 本质上可实现样式隔离
 *
 * @param children 子元素
 * @param className 类名
 * @param style 行级样式
 */
const ShadowContainer: React.FC<ShadowContainerProps> = ({ children, className, style }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const shadowRootRef = useRef<ShadowRoot | null>(null);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || shadowRootRef.current) return;

    shadowRootRef.current = host.attachShadow({ mode: "open" });
    forceUpdate(v => v + 1);
  }, []);

  return (
      <div ref={hostRef} className={className} style={style}>
        {shadowRootRef.current &&
            createPortal(children, shadowRootRef.current)}
      </div>
  );
};

export default ShadowContainer;
