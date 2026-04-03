import React from "react";
import {DndProvider} from "react-dnd";
import {HTML5Backend} from "react-dnd-html5-backend";
import DropHandler from "@/app/resume/components/drop/drop-handler";

const DropService: React.FC<{children: React.ReactNode}> = ({ children }) => {
  return (
    <DndProvider backend={HTML5Backend}>
      <DropHandler>
        {children}
      </DropHandler>
    </DndProvider>
  )
};

export default DropService;
