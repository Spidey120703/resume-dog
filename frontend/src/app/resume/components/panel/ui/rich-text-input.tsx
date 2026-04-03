'use client'

import React, {useEffect, useMemo, useState} from "react";
import 'braft-editor/dist/index.css'
import _ from "lodash";
import dynamic from "next/dynamic";
import {Spin} from "antd";

const BraftEditor = dynamic(
    () => import("braft-editor"),
    { ssr: false, loading: () => <div className="flex justify-center"><Spin /></div> }
);

export interface RichTextInputProps {
  value: string;
  onChange: (value: string) => void;
}

const RichTextInput: React.FC<RichTextInputProps> = React.memo(({value, onChange}) => {
  const [editorState, setEditorState] = useState(null);

  useEffect(() => {
    import('braft-editor').then(module => {
      setEditorState(module.default.createEditorState(value));
    })
  }, [])


  const handleChange = useMemo(
      () =>
          _.debounce((editorState) => {
            setEditorState(editorState)
            onChange?.(editorState.toHTML())
          }, 0),
      [onChange]
  )

  useEffect(() => {
    return () => handleChange.cancel()
  }, [handleChange])

  return (
      <BraftEditor
        value={editorState}
        controls={[
          "text-color",
          "font-size",
          "bold",
          "italic",
          "list-ul",
          "list-ol",
          "underline",
          "superscript",
          "subscript",
          "text-align",
          "text-indent",
          "link",
          "remove-styles",
          "fullscreen",
        ]}
        contentStyle={{ height: "250px" }}
        onChange={(state) => {
          handleChange(state)
        }}
      />
  )
})

export default RichTextInput;
