'use client'

import React from "react";
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {MenuOutlined} from "@ant-design/icons";

interface RowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  'data-row-key': string;
}

const RowContext = React.createContext<Pick<ReturnType<typeof useSortable>, 'attributes' | 'listeners'>>(null)

export const DraggableRow: React.FC<Readonly<RowProps>> = (props) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: props['data-row-key']
  })

  const style: React.CSSProperties = {
    ... props.style,
    transform: CSS.Translate.toString(transform),
    transition,
    ...(isDragging ? { position: 'relative', zIndex: 99999 } : {})
  }

  return (
      <RowContext.Provider value={{ attributes, listeners }}>
        <tr {...props} ref={setNodeRef} style={style} />
      </RowContext.Provider>
  )
}

export const RowDragHandle: React.FC = () => {
  const ctx = React.useContext(RowContext);
  if (!ctx) {
    return null;
  }
  return (
      <MenuOutlined
        suppressHydrationWarning
        {...ctx.attributes}
        {...ctx.listeners}
        style={{fontSize: 18, cursor: "move"}}
      />
  )
}