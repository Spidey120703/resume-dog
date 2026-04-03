'use client'

import {Button, ColorPicker, Dropdown, DropdownProps, Input, InputNumber, Space} from "antd";
import React, {ChangeEvent, useEffect, useReducer, useState} from "react";
import type {AggregationColor} from "antd/es/color-picker/color";
import {useResumeConfigStore} from "@/app/resume/_stores/resume-config-store";
import {CloudServerOutlined, FilePdfOutlined} from "@ant-design/icons";
import {exportPDF, saveResume} from "@/app/_api/resume";
import {useResumeRecordStore} from "@/app/resume/_stores/resume-record-store";
import {useResumeFormDataStore} from "@/app/resume/_stores/resume-form-data-store";
import {useNotification} from "@/app/ui/use-notification";
import {useDownload} from "@/app/lib/programmatic-file-access";
import {useExportService} from "@/app/resume/components/export-service";
import TemplatePicker from "@/app/resume/components/preview/template-picker";
import {emitter, ResumeEvent} from "@/app/lib/event-bus";

const Toolbar: React.FC = () => {
  const service = useExportService();

  const resumeRecord = useResumeRecordStore((state) => state.data);
  const pullResumeRecord = useResumeRecordStore((state) => state.loadData);
  const resumeFormData = useResumeFormDataStore((state) => state.resumeFormData);
  const config = useResumeConfigStore((state) => state.config);
  const updateConfig = useResumeConfigStore((state) => state.setConfigByFieldName);

  /**
   * 导出选项，doExport 的 format 值需和后端看齐
   */
  const exportOptions: DropdownProps['menu']['items'] = [
    {
      key: 'a4',
      label: (
          <div onClick={() => doExport('A4')}>分页PDF</div>
      ),
    },
    {
      key: 'dynamic',
      label: (
          <div onClick={() => doExport('dynamic')}>整页PDF</div>
      ),
    }
  ] as const;

  // 下载状态，防止连续点击触发不确定结果
  const [downloadState, dispatchDownloadState] = useReducer(
      (state: boolean, action: string) => {
        switch (action) {
          case 'downloading': return true;
          case 'downloaded': return false;
        }
        return state;
      }, false);

  // 保存状态，防止连续点击触发不确定结果
  const [saveState, dispatchSaveState] = useReducer(
      (state: boolean, action: string) => {
        switch (action) {
          case 'saving': return true;
          case 'saved': return false;
        }
        return state;
      }, false);

  // 切换模板
  const [open, setOpen] = useState(false);

  /**
   * 导出按钮的导出PDF功能
   *
   * 成功则直接获得pdf文件，失败则获得html文件（后续可能会修改成导出图片）
   *
   * @param format 导出的分页格式，目前是`分页`和`整页`两种，需和后端看齐
   */
  const doExport = (format: string) => {
    if (downloadState || !config) {
      return;
    }
    dispatchDownloadState('downloading');

    const html = service.getHTML();
    exportPDF(config.fileName, html, format)
      .then(res => {
        if (!res) return;
        useNotification().success('导出成功');
        useDownload(`${config.fileName}.pdf`, new Blob([res.data], { type: res.headers["Content-Type"] as string }));
      })
      .catch((err) => {
        useNotification().error(err.response?.data?.message ?? '导出失败', '正在为您导出网页文件');
        useDownload(`${config.fileName}.html`, new Blob([html], { type: 'text/html' }));
      })
      .finally(() => {
        dispatchDownloadState('downloaded');
      });
  }

  /**
   * 保存按钮的功能
   *
   * 保存成功，则会在线获取（拉取）同步简历状态；
   * 保存失败，则会导出原始 json 文件，方便在个人中心导入
   */
  const doSave = () => {
    dispatchSaveState('saving');
    saveResume({ id: resumeRecord?.id, config, resume: resumeFormData })
      .then(() => {
        useNotification().success('保存成功');
        // 拉取后端数据，同步状态（尤其是 id）
        pullResumeRecord()
          .catch(() => {
            useNotification().error('简历信息拉取失败')
          })
          .finally(() => {
            dispatchSaveState('saved');
          });
      })
      .catch((err) => {
        // 失败提示，未登录则提示用户目前是匿名状态
        if (err.response?.data?.code === 401) {
          useNotification().info('保存失败',
            <>
              <div>正在为您导出数据</div>
              <div style={{opacity: 0.75}}>您目前是匿名状态，无法保存</div>
            </>
          );
        } else {
          // 出现这种提示，一般是后端出问题，需要优先排查后端
          useNotification().error(err.response?.data?.message ?? '保存失败', '正在为您导出数据');
        }
        // 导出 json
        const data = {config, resume: resumeFormData};
        useDownload(`${config.fileName}.json`, new Blob([JSON.stringify(data)], { type: 'application/json' }));
        dispatchSaveState('saved');
      })
  }

  // 注册一个全局的保存事件，用于覆盖根节点的浏览器默认行为
  useEffect(() => {
    emitter.on(ResumeEvent.DO_SAVE, doSave);
    return () => emitter.off(ResumeEvent.DO_SAVE, doSave);
  }, []);

  if (config === null) {
    return null
  }

  return (
      <>
        <div className="h-[48px] bg-white shadow-sm px-[12px] flex gap-[12px] items-center">
          <Space size={0}>
            <span>主题色：</span>
            <ColorPicker defaultValue="#3978a3" value={config.color}
                         onChange={(value: AggregationColor) => updateConfig('color', `#${value.toHex()}` )}/>
          </Space>
          <Space size={0}>
            <span>内边距：</span>
            <InputNumber min={0} max={100} defaultValue={20} value={config.padding}
                         onChange={(value: number) => updateConfig('padding', value)}/>
          </Space>
          <Space size={0}>
            <span>字号：</span>
            <InputNumber min={12} max={100} defaultValue={14} value={config.fontSize}
                         onChange={(value: number) => updateConfig('fontSize', value)}/>
          </Space>
          <Space size={0}>
            <span>行间距：</span>
            <InputNumber min={12} max={100} defaultValue={28} value={config.lineHeight}
                         onChange={(value: number) => updateConfig('lineHeight', value)}/>
          </Space>
          <Space size={0}>
            <span>字间距：</span>
            <InputNumber min={0} max={100} defaultValue={0} value={config.letterSpacing}
                         onChange={(value: number) => updateConfig('letterSpacing', value)}/>
          </Space>
          <Space size={0}>
            <Input placeholder="导出文件名" value={config.fileName} styles={{root: {width: '150px'}}}
                   onChange={(event: ChangeEvent<HTMLInputElement>) => updateConfig('fileName', event.target.value)}/>
          </Space>
          <Button icon={<CloudServerOutlined />} onClick={doSave} loading={saveState}>保存</Button>
          <Dropdown menu={{ items: exportOptions }} disabled={downloadState}>
            <Button icon={<FilePdfOutlined />} type="primary" loading={downloadState}>导出</Button>
          </Dropdown>
          <div className="flex-1"></div>
          <Button
            styles={{
              root: {
                background: 'linear-gradient(135deg, #6253e1, #04befe)',
                color: 'white'
              }
            }}
            onClick={() => setOpen(true)}
          >切换模板</Button>
        </div>
        <TemplatePicker
          open={open}
          onSelect={(id) => {
            updateConfig('template', id);
            setOpen(false);
          }}
          onCancel={() => setOpen(false)}
        />
      </>
  )
}

export default Toolbar;
