import React from "react";
import {useHTMLWrapper} from "@/app/lib/html";

/**
 * 导出服务的钩子接口
 */
export type ExportServiceHooks = ReturnType<typeof useExportServiceHooks>

/**
 * 导出服务钩子的默认实现
 */
const useExportServiceHooks = () => {
  /**
   * 预览的 div 节点引用
   */
  const rootRef: React.MutableRefObject<HTMLDivElement> = React.useRef<HTMLDivElement>(null);

  /**
   * 获取 html 内容的钩子
   */
  const getHTML = (): string => {
    if (!rootRef.current) return '';
    return useHTMLWrapper(rootRef.current.outerHTML);
  };
  return { rootRef, getHTML }
};

/**
 * 导出服务的上下文
 */
const ExportServiceContext = React.createContext<ExportServiceHooks>(null);

/**
 * 获取导出服务钩子实例（对象）
 */
export const useExportService = (): ExportServiceHooks => {
  return React.useContext(ExportServiceContext);
}

/**
 * 导出服务的 Provider
 * @param children
 * @constructor
 */
export const ExportService: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 直接使用默认实现
  const hooks = useExportServiceHooks();
  return (
      <ExportServiceContext.Provider value={hooks}>
        {children}
      </ExportServiceContext.Provider>
  )
}
