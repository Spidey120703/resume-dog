import {Button, Popover, Space} from "antd";
import {newResumeCard, newResumeContent, newResumeField, ResumeModule} from "@/app/resume/components/types";
import React from "react";

export interface AddToolbarProps {
  onAdd: (mod: ResumeModule) => void;
}

const AddToolbar: React.FC<AddToolbarProps> = ({onAdd}) => {
  const fieldRender = () => (
      <div style={{ width: `400px` }}>
        {
          [`1`,`2`].map((item) => (
              <div
                key={item}
                style={{
                  display: `inline-flex`,
                  alignItems: `center`,
                  width: `50%`
                }}
              >
                <span style={{ whiteSpace: `nowrap` }}>
                  <span
                    style={{
                      minWidth: `60px`,
                      display: `inline-flex`,
                      justifyContent: `space-between`
                    }}
                  >
                    <span>标</span>
                    <span>题</span>
                  </span>
                </span>：
                <span
                  style={{
                    fontSize: `14px`,
                    lineHeight: `28px`,
                    letterSpacing: `0px`,
                    flex: `1 1 0%`
                  }}
                >内容</span>
              </div>
          ))
        }
      </div>
  )

  const cardRender = () => (
      <div style={{ width: `400px` }}>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexFlow: 'wrap',
            fontWeight: '700',
            justifyContent: 'space-between',
            height: '28px',
            lineHeight: '28px',
            marginBottom: '10px',
            color: 'rgb(57, 120, 163)',
          }}
        >
          <div>
            <span>开始</span>
            &nbsp;~&nbsp;
            <span>结束</span>
          </div>
          <div
            style={{
              lineHeight: '1',
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >标题</div>
          <div>副标题</div>
        </div>
        <div
          style={{
            padding: '0px',
            wordBreak: 'break-all',
          }}
        >富文本内容，支持<b>加粗</b>、<i>斜体</i>、<u>下划线</u>、<sup>上标</sup>、<sub>下标</sub>等特性。</div>
      </div>
  )

  const contentRender = () => (
      <div style={{ width: `400px` }}>
        <div
          style={{
            padding: '0px',
            wordBreak: 'break-all',
          }}
        >富文本内容，支持<b>加粗</b>、<i>斜体</i>、<u>下划线</u>、<sup>上标</sup>、<sub>下标</sub>等特性。</div>
      </div>
  )
  return (
    <Space.Compact className="w-full p-[12px]">
      <Popover
          placement="bottomLeft"
          trigger="hover"
          mouseEnterDelay={1.5}
          title="新增信息"
          content={fieldRender}
      >
        <Button
            color="primary"
            variant="filled"
            className="flex-1"
            onClick={() => onAdd(newResumeField())}
        >新增信息</Button>
      </Popover>
      <Popover
          placement="bottom"
          trigger="hover"
          mouseEnterDelay={1.5}
          title="新增经历"
          content={cardRender}
      >
        <Button
            color="orange"
            variant="filled"
            className="flex-1"
            onClick={() => onAdd(newResumeCard())}
        >新增经历</Button>
      </Popover>
      <Popover
          placement="bottomRight"
          trigger="hover"
          mouseEnterDelay={1.5}
          title="新增内容"
          content={contentRender}
      >
        <Button
            color="cyan"
            variant="filled"
            className="flex-1"
            onClick={() => onAdd(newResumeContent())}
        >新增内容</Button>
      </Popover>
    </Space.Compact>
  )
};

export default AddToolbar;
