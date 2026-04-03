import React, {LegacyRef} from "react";
import {DropTargetMonitor, useDrop} from "react-dnd";
import {NativeTypes} from "react-dnd-html5-backend";
import {useNotification} from "@/app/ui/use-notification";
import {useResumeRecordStore} from "@/app/resume/_stores/resume-record-store";
import {useResumeConfigStore} from "@/app/resume/_stores/resume-config-store";
import {useResumeFormDataStore} from "@/app/resume/_stores/resume-form-data-store";

const DropHandler: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const setResumeRecord = useResumeRecordStore((state) => state.setData);
  const setResumeConfig = useResumeConfigStore((state) => state.setConfig);
  const setResumeFormData = useResumeFormDataStore((state) => state.setResumeFormData);
  const [{ canDrop, isOver }, drop] = useDrop(
      () => ({
        accept: [NativeTypes.FILE],
        drop(item: { files: File[] }) {
          if (!item.files.length) {
            return;
          }
          const file = item.files[0];
          if (file.type !== 'application/json') {
            useNotification().error('无效文件', '请拖入本站导出的 JSON 文件');
            return;
          }

          const reader = new FileReader();
          reader.onload = (event) => {
            const text = event.target.result as string;
            try {
              const data = JSON.parse(text);
              if (!data.config || !data.resume) {
                useNotification().error('无效数据', '请上传本站导出的 JSON 数据');
                return;
              }
              setResumeRecord({ json: data }); // 覆盖后端返回给前端的记录缓存
              setResumeConfig(data.config); // 覆盖当前的简历配置
              setResumeFormData(data.resume); // 覆盖当前的简历数据
              useNotification().success('导入成功');
            } catch (e) {
              useNotification().error('文件解析失败', '请上传本站导出的 JSON 数据');
            }
          };
          reader.onerror = () => {
            useNotification().error('文件读取失败');
          };
          reader.readAsText(file);
        },
        canDrop(item: any) {
          console.log(item.files)
          return true;
        },
        hover(item: any) {},
        collect: (monitor: DropTargetMonitor) => {
          console.log(monitor.isOver(), monitor.canDrop())
          return {
            isOver: monitor.isOver(),
            canDrop: monitor.canDrop(),
          }
        },
      }),
  )
  const isActive = () => canDrop && isOver;
  return (
      <div
        ref={drop as unknown as LegacyRef<HTMLDivElement>}
        style={{ opacity: isActive() ? 0.5 : 1, transition: `100ms opacity` }}
      >{children}</div>
  )
}

export default DropHandler;
