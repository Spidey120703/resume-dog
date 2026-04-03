import React, {useEffect} from 'react';
import {Modal} from "antd";
import PreviewRoot from "@/app/resume/components/preview/preview-root";
import {TemplateRoots} from "@/app/resume/components/preview/template";
import ShadowContainer from "@/app/components/shadow-container";
import {A4PageRatio, ViewportWidth} from "@/app/resume/components/a4";
import SimpleBar from "simplebar-react";
import {useGlobalStyleSheet} from "@/app/lib/html";

export interface TemplatePickerProps {
  open: boolean;
  onSelect: (id: number) => void;
  onCancel: () => void;
}

const TemplatePicker: React.FC<TemplatePickerProps> = ({ open, onSelect, onCancel }) => {

  const [innerStyle, setInnerStyle] = React.useState<string>(``);

  useEffect(() => {
    const style = useGlobalStyleSheet();
    setInnerStyle(style);
  }, []);

  return (
    <Modal
      title="模板列表"
      open={open}
      onCancel={onCancel}
      destroyOnHidden
      okButtonProps={{style: {display: 'none'}}}
      width="90vw"
      centered
    >
      <div style={{ height: `80vh` }}>
        <SimpleBar style={{ height: `100%` }}>
          <div className="grid gap-[20px] justify-center justify-items-center" style={{ gridTemplateColumns: 'repeat(auto-fit, 410px)' }}>
            {
              TemplateRoots
                .map((root, index) => ({root, index }))
                .filter(item => item.root)
                .map(item => (
                  <div
                    key={item.index}
                    className="w-[410px] cursor-pointer hover:opacity-95 active:opacity-80"
                    style={{
                      height: `${410 / A4PageRatio}px`,
                    }}
                    onClick={() => onSelect(item.index)}
                  >
                    <ShadowContainer
                      className="shadow border border-slate-300"
                      style={{
                        scale: 0.5,
                        width: `${ViewportWidth}px`,
                        transformOrigin: 'left top',
                        overflow: 'hidden',
                        aspectRatio: A4PageRatio,
                      }}
                    >
                      <style>{ innerStyle }</style>
                      <div style={{ pointerEvents: "none", userSelect: "none" }}>
                        <PreviewRoot previewOnly TemplateRoot={item.root} />
                      </div>
                    </ShadowContainer>
                  </div>
                ))
            }
          </div>
        </SimpleBar>
      </div>
    </Modal>
  )
}

export default TemplatePicker;
