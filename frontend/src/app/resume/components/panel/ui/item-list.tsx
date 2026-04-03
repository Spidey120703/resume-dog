'use client'

import React from 'react'
import {Divider} from "antd";
import {ResumeModuleItem, ResumeModuleType} from "@/app/resume/components/types";
import FieldForm from "@/app/resume/components/panel/field-form";
import ItemToolbar from "@/app/resume/components/panel/ui/item-toolbar";
import CardForm from "@/app/resume/components/panel/card-form";
import {Direction} from "@/app/resume/components/panel/ui/types";

export interface ItemListProps {
  type: ResumeModuleType;
  items: ResumeModuleItem[];
  onChange: (key: string, prop: string, value: string) => void;
  onAdd: (key: string) => void;
  onMove: (key: string, direction: Direction) => void;
  onRemove: (key: string) => void;
}

const ItemComponentMap = {
  [ResumeModuleType.FIELD]: FieldForm,
  [ResumeModuleType.CARD]: CardForm,
} as const;

const ItemList: React.FC<ItemListProps> = ({ type, items, onChange, onAdd, onMove, onRemove }) => {
  let ItemComponent = ItemComponentMap[type];
  if (!ItemComponent) {
    return null
  }
  return (
      <>
        {
          items.map((item, index) => (
              <React.Fragment key={index}>
                <ItemComponent
                  item={item}
                  onChange={(prop: string, value: string) => onChange(item.key, prop, value)}
                />
                <ItemToolbar
                  index={index}
                  total={items.length}
                  onAdd={() => onAdd(item.key)}
                  onMove={(d) => onMove(item.key, d)}
                  onRemove={() => onRemove(item.key)}
                />
                <Divider />
              </React.Fragment>
          ))
        }
      </>
  )
};

export default ItemList
