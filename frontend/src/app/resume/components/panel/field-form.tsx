'use client'

import React from 'react'
import {Form, Input, Select} from "antd";
import {ResumeField, ResumeFieldWidth} from "@/app/resume/components/types";
import {ResumeItemProps} from "@/app/resume/components/panel/types";

const FieldForm: React.FC<ResumeItemProps<ResumeField>> = ({ item: field, onChange }) => {
  return (
      <>
        <Form.Item label="字段名称">
          <Input
            value={field.label}
            defaultValue="标题"
            allowClear
            onChange={(e) => onChange('label', e.target.value)}
          />
        </Form.Item>
        <Form.Item label="填写内容">
          <Input
            value={field.value}
            defaultValue="内容"
            allowClear
            onChange={(e) => onChange('value', e.target.value)}
          />
        </Form.Item>
        <Form.Item label="宽度占比">
          <Select
            value={field.width}
            defaultValue={ResumeFieldWidth.HALF}
            onChange={(value) => onChange('width', value)}
            options={[
              { label: '一半', value: ResumeFieldWidth.HALF },
              { label: '整行', value: ResumeFieldWidth.FULL },
              { label: '三分之一', value: ResumeFieldWidth.THIRD },
            ]}
          />
        </Form.Item>
      </>
  )
}

export default FieldForm;
