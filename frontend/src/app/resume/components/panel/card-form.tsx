'use client'

import React from "react";
import {Form, Input} from "antd";
import {ResumeCard} from "@/app/resume/components/types";
import {ResumeItemProps} from "@/app/resume/components/panel/types";
import RichTextInput from "@/app/resume/components/panel/ui/rich-text-input";

const CardForm: React.FC<ResumeItemProps<ResumeCard>> = ({ item: section, onChange}) => {
  return (
      <>
        <Form.Item label="开始时间">
          <Input
              value={section.startTime}
              defaultValue="2026-01"
              allowClear
              onChange={(e) => onChange('startTime', e.target.value)}
          />
        </Form.Item>
        <Form.Item label="结束时间">
          <Input
              value={section.endTime}
              defaultValue="2026-01"
              allowClear
              onChange={(e) => onChange('endTime', e.target.value)}
          />
        </Form.Item>
        <Form.Item label="主标题">
          <Input
              value={section.title}
              defaultValue="标题"
              allowClear
              onChange={(e) => onChange('title', e.target.value)}
          />
        </Form.Item>
        <Form.Item label="副标题">
          <Input
              value={section.subtitle}
              defaultValue="标题"
              allowClear
              onChange={(e) => onChange('subtitle', e.target.value)}
          />
        </Form.Item>
        <Form.Item>
          <RichTextInput
            value={section.content}
            onChange={(value) => onChange('content', value)}
          />
        </Form.Item>
      </>
  )
}

export default CardForm
