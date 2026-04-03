'use client'

import React from "react";
import {ArrowLeftOutlined} from "@ant-design/icons";
import ItemList from "@/app/resume/components/panel/ui/item-list";
import {useResumeFormDataStore} from "@/app/resume/_stores/resume-form-data-store";
import {Direction} from "@/app/resume/components/panel/ui/types";
import {newResumeFieldItem, newResumeCardItem, ResumeModuleType} from "@/app/resume/components/types";
import ContentForm from "@/app/resume/components/panel/content-form";
import {Form} from "antd";
import MetaForm from "@/app/resume/components/panel/meta-form";

export interface ResumeInfoListProps {
  editKey: string;
  onExit?: () => void;
}

/**
 * 简历条目表单
 * @param editKey 编辑的模块ID
 * @param onExit 退出钩子
 * @constructor
 */
const ResumeFormList: React.FC<ResumeInfoListProps> = ({ editKey, onExit }) => {
  const module = useResumeFormDataStore((state) => state.resumeFormData).find(i => i.key === editKey);

  // 修改单个内容表单，针对 content 类型的表单，没有列表
  const updateContentByKey = useResumeFormDataStore((state) => state.updateContentByKey);

  // 修改多个条目表单，针对 field、card 类型的表单，包含列表
  const updateItemByKey = useResumeFormDataStore((state) => state.updateItemByKey);
  const addItemByKey = useResumeFormDataStore((state) => state.addItemByKey);
  const moveItemByKey = useResumeFormDataStore((state) => state.moveItemByKey);
  const removeItemByKey = useResumeFormDataStore((state) => state.removeItemByKey);
  const updateMetaByKey = useResumeFormDataStore((state) => state.updateMetaByKey);

  const handleAdd = (key: string) => {
    switch (module.type) {
      case ResumeModuleType.FIELD:
        addItemByKey(module.key, key, newResumeFieldItem)
        break;
      case ResumeModuleType.CARD:
        addItemByKey(module.key, key, newResumeCardItem)
        break;
    }
  }

  const handleMove = (key: string, direction: Direction) => {
    moveItemByKey(module.key, key, direction)
  }

  const handleRemove = (key: string) => {
    removeItemByKey(module.key, key);
  }

  const handleChange = (key: string, prop: string, value: string) => {
    updateItemByKey(module.key, key, prop, value);
  }

  const handleMetaChange = (prop: string, value: any) => {
    updateMetaByKey(module.key, prop, value);
  }

  return (
      <div>
        <div className="h-12 flex items-center border-b px-2 border-slate-300 sticky top-0 backdrop-blur-xl z-100 bg-[#ffffffcc]">
          <ArrowLeftOutlined className="mr-2 cursor-pointer text-[20px]" onClick={() => onExit?.()} />
          <span className="text-[16px]">{module.name}</span>
        </div>
        <div className="p-[20px]">
          <Form autoComplete="off">
            {
              module.meta &&
                <MetaForm
                  onChange={handleMetaChange}
                  meta={module.meta!}
                />
            }
            {
              module.type === ResumeModuleType.CONTENT ?
              <ContentForm
                content={module.content!}
                onChange={(content) => updateContentByKey(module.key, content)}
              /> :
              <ItemList
                onAdd={handleAdd}
                onMove={handleMove}
                onRemove={handleRemove}
                onChange={handleChange}
                type={module.type}
                items={module.items!}
              />
            }
          </Form>
        </div>
      </div>
  )
}

export default ResumeFormList;
