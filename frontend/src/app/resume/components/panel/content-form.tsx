'use client'

import RichTextInput from "@/app/resume/components/panel/ui/rich-text-input";
import { Form } from "antd";
import React from "react";

export interface ContentItemProps {
  content: string;
  onChange: (section: string) => void;
}

const ContentForm: React.FC<ContentItemProps> = ({ content, onChange }) => {
  return (
      <Form.Item>
        <RichTextInput value={content} onChange={(value) => onChange(value)} />
      </Form.Item>
  )
}

export default ContentForm;
