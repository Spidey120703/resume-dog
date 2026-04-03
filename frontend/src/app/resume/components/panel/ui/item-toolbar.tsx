'use client'

import React from "react";
import {Button, Space} from "antd";
import {ArrowDownOutlined, ArrowUpOutlined, DeleteOutlined, PlusOutlined} from "@ant-design/icons";
import {Direction} from "@/app/resume/components/panel/ui/types";

export interface ItemToolbarProps {
  index: number;
  total: number;
  onAdd: () => void;
  onMove: (direction: Direction) => void;
  onRemove: () => void;
}

const ItemToolbar: React.FC<ItemToolbarProps> = ({ index, total, onAdd, onMove, onRemove }) => {
  return (
      <Space>
        <Button
          icon={<PlusOutlined />}
          color="primary"
          variant="outlined"
          onClick={() => onAdd()}
        >新增</Button>
        <Button
          icon={<ArrowUpOutlined />}
          disabled={index === 0}
          onClick={() => onMove(Direction.Up)}
        >上移</Button>
        <Button
          icon={<ArrowDownOutlined />}
          disabled={index + 1 === total}
          onClick={() => onMove(Direction.Down)}
        >下移</Button>
        <Button
          icon={<DeleteOutlined />}
          color="danger"
          variant="outlined"
          disabled={total <= 1}
          onClick={() => onRemove()}
        >删除</Button>
      </Space>
  )
}

export default ItemToolbar;
