'use client'

import React from "react";
import ResumeTable from "@/app/resume/components/table/resume-table";
import ResumeFormList from "@/app/resume/components/panel/resume-form-list";
import SimpleBar from "simplebar-react";
import {useResumeFormDataStore} from "@/app/resume/_stores/resume-form-data-store";

/**
 * 简历编辑左侧的模块列表和编辑表单的业务组件
 */
const ResumePanel: React.FC = () => {
  const removeModuleByKey = useResumeFormDataStore((state) => state.removeModuleByKey);
  const addModule = useResumeFormDataStore((state) => state.addModule);

  // 正在编辑的模块Key，同时可用于描述编辑状态，null 为未编辑状态
  const [editKey, setEditKey] = React.useState<string>(null);

  return (
      <SimpleBar className="bg-white shadow-sm w-[448px] h-full overflow-x-hidden overflow-y-auto scrollbar" style={{ height: '100%' }}>
        {
          editKey === null ?
          <ResumeTable
            onEdit={key => setEditKey(key)}
            onRemove={key => removeModuleByKey(key)}
            onAdd={addModule}
          /> :
          <ResumeFormList editKey={editKey} onExit={() => setEditKey(null)} />
        }
      </SimpleBar>
  )
}

export default ResumePanel;
