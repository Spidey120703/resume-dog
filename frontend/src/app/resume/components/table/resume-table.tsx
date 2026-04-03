'use client'

import React from "react";
import type { DragEndEvent } from '@dnd-kit/core';
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import {
  Button,
  Divider,
  Flex,
  Input,
  Popconfirm,
  Popover,
  Space,
  Switch,
  Table,
  TableProps,
  Tooltip,
  Typography
} from "antd";
import {newResumeCard, newResumeContent, newResumeField, ResumeModule} from '@/app/resume/components/types'
import { DraggableRow, RowDragHandle } from "@/app/resume/components/table/draggable-row";
import { useResumeFormDataStore } from "@/app/resume/_stores/resume-form-data-store";
import AddToolbar from "@/app/resume/components/table/add-toolbar";

export interface ResumeTableProps {
  onEdit: (key: string) => void;
  onRemove: (key: string) => void;
  onAdd: (mod: ResumeModule) => void;
}

const ResumeTable: React.FC<ResumeTableProps> = ({onEdit, onRemove, onAdd}) => {

  const dataSource = useResumeFormDataStore((state) => state.resumeFormData)
  const updateNameByKey = useResumeFormDataStore((state) => state.updateNameByKey)
  const updateEnabledByKey = useResumeFormDataStore((state) => state.updateEnabledByKey)
  const moveRow = useResumeFormDataStore((state) => state.moveModule)

  const sensors = useSensors(
    useSensor(PointerSensor, {
        activationConstraint: {
          distance: 1,
        }
      })
  );

  if (dataSource === null) {
    return null
  }

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (active.id != over?.id) {
      moveRow(active.id, over?.id);
    }
  }

  const columns: TableProps<ResumeModule>['columns'] = [
    {
      title: '',
      key: 'order',
      align: 'center',
      render: () => <RowDragHandle />,
    },
    {
      title: '模块名称',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
          <Input
            value={text}
            onChange={(e) => updateNameByKey(record.key, e.target.value)}
          />
      ),
    },
    {
      title: '启用',
      dataIndex: 'enabled',
      key: 'enabled',
      align: 'center',
      width: 60,
      render: (bool, record) => (
          <Switch
            value={bool}
            onChange={(val) => updateEnabledByKey(record.key, val)}
          />
      ),
    },
    {
      title: '操作',
      key: 'opt',
      align: 'center',
      width: 100,
      render: (_, record) => (
          <Space size={0} separator={<Divider vertical />}>
            <Button color="primary" variant="link" styles={{ root: { padding: 0 }}} onClick={() => onEdit(record.key)}>填写</Button>
            {
              record.meta ?
                <Tooltip title={ <span>此模块包含个人头像<br/>不建议删除，可以禁用</span> } placement="bottomRight" mouseEnterDelay={3}>
                  <div style={{ width: `28px`, height: `22px` }} />
                </Tooltip>:
                <Popconfirm
                  title="删除模块"
                  description="确定要删除吗？"
                  placement="bottomRight"
                  onConfirm={() => onRemove(record.key)}
                >
                  <Button color="danger" variant="link" styles={{ root: { padding: 0 }}}>删除</Button>
                </Popconfirm>
            }
          </Space>
      ),
    },
  ]

  return (
      <>
        <DndContext sensors={sensors} modifiers={[restrictToVerticalAxis]} onDragEnd={onDragEnd}>
          <SortableContext
            items={dataSource.map((i) => i.key)}
            strategy={verticalListSortingStrategy}
          >
            <Table<ResumeModule>
              pagination={false}
              components={{
                body: {
                  row: DraggableRow,
                },
              }}
              columns={columns}
              dataSource={dataSource}
              styles={{
                header: {
                  cell: {
                    padding: '12px 8px',
                  },
                },
                body: {
                  cell: {
                    padding: '12px 8px',
                  },
                },
              }}
            />
          </SortableContext>
        </DndContext>
        <AddToolbar onAdd={onAdd} />
      </>
  )
}

export default ResumeTable;
