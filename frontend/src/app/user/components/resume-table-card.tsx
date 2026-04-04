'use client';

import React, {useEffect, useState} from 'react'
import {Button, Card, Popconfirm, Space, Table, TablePaginationConfig, TableProps} from "antd";
import {deleteResume, listResumesByPage, saveResume} from "@/app/_api/resume";
import {useNotification} from "@/app/ui/use-notification";
import dayjs from "dayjs";
import {useDownload, useUpload} from "@/app/lib/programmatic-file-access";
import {ResumeEntity, useResumeRecordStore} from "@/app/resume/_stores/resume-record-store";
import {useRouter} from "next/navigation";
import {PlusCircleOutlined} from "@ant-design/icons";

interface ResumeRow extends ResumeEntity {
  createAt: string;
  updateAt: string;
}

interface PaginationParams {
  pagination: TablePaginationConfig;
}

const ResumeTableCard: React.FC = () => {
  const router = useRouter();

  const setResumeData = useResumeRecordStore((state) => state.setData)

  const [dataSource, setDataSource] = useState<ResumeRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [tableParams, setTableParams] = useState<PaginationParams>({
   pagination: {
     showSizeChanger: true,
     size: undefined,
     current: 1,
     pageSize: 10,
   }
  });

  const fetchData = () => {
    setLoading(true);
    listResumesByPage(tableParams.pagination.current, tableParams.pagination.pageSize)
      .then(res => {
        setDataSource(res.data.data.data);
        setTableParams({
          pagination: {
            ... tableParams.pagination,
            total: res.data.data.total,
          }
        });
      })
      .catch(err => {
        useNotification().error(err.response.data.message ?? '无法获取数据');
      })
      .finally(() => {
        setLoading(false);
      })
  }

  useEffect(fetchData, [
    tableParams.pagination?.current,
    tableParams.pagination?.pageSize,
  ]);

  const handleTableChange: TableProps<ResumeRow>['onChange'] = (pagination) => {
    setTableParams({ pagination });
  }

  const onDuplicate = (record: ResumeRow) => {
    saveResume(record.json)
      .then(() => {
        useNotification().success('复制成功');
        fetchData();
      })
      .catch(() => {
        useNotification().error('复制失败');
      });
  }
  const onEdit = (record: ResumeRow) => {
    setResumeData(record);
    router.push('/resume');
  }
  const onExport = (record: ResumeRow) => {
    useDownload(`${record.json.config.fileName}.json`, new Blob([JSON.stringify(record.json)], { type: 'application/json' }));
    useNotification().success('导出成功');
  }
  const onDelete = (record: ResumeRow) => {
    deleteResume(record.id)
      .then(() => {
        useNotification().success('删除成功');
        fetchData();
      })
      .catch(() => {
        useNotification().error('删除失败');
      });
  }

  const columns: TableProps<ResumeRow>['columns'] = [
    {
      title: '导出文件名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '创建时间',
      dataIndex: 'createAt',
      key: 'createAt',
      width: 180,
      render: (text) => dayjs(text).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '修改时间',
      dataIndex: 'updateAt',
      key: 'updateAt',
      width: 180,
      render: (text) => dayjs(text).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '操作',
      key: 'operations',
      align: 'center',
      width: 60,
      render: (text, record) => (
          <Space>
            <Button color="primary" variant="link" styles={{ root: { padding: 0 }}} onClick={() => onDuplicate(record)}>复制</Button>
            <Button color="primary" variant="link" styles={{ root: { padding: 0 }}} onClick={() => onEdit(record)}>编辑</Button>
            <Button color="primary" variant="link" styles={{ root: { padding: 0 }}} onClick={() => onExport(record)}>导出</Button>
            <Popconfirm
              title="删除简历"
              description="确定要删除此简历么？删除后无法恢复！"
              placement="bottomRight"
              onConfirm={() => onDelete(record)}
            >
              <Button color="danger" variant="link" styles={{ root: { padding: 0 }}}>删除</Button>
            </Popconfirm>
          </Space>
      )
    }
  ];

  const onImport = () => {
    useUpload({
      accept: 'application/json',
      onSelected: (files) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const text = event.target.result as string;
          try {
            const data = JSON.parse(text);
            if (!data.config || !data.resume) {
              useNotification().error('无效数据', '请上传本站导出的 JSON 数据');
              return;
            }
            saveResume(data)
              .then(() => {
                useNotification().success('导入成功');
                fetchData();
              })
              .catch(() => {
                useNotification().success('导入失败');
              });
          } catch (e) {
            useNotification().error('文件解析失败', '请上传本站导出的 JSON 数据');
          }
        };
        reader.onerror = () => {
          useNotification().error('文件读取失败');
        };
        reader.readAsText(files[0]);
      }
    })
  }

  const onNew = () => {
    setResumeData({});
    router.push('/resume');
  }

  return (
      <Card title="个人简历" variant="borderless" extra={
        <Space>
          <Button type="primary" onClick={onImport}>导入数据</Button>
          <Button type="primary" icon={<PlusCircleOutlined />} onClick={onNew}>新增</Button>
        </Space>
      }>
        <Table<ResumeRow>
          size="middle"
          columns={columns}
          rowKey={record => record.id}
          dataSource={dataSource}
          pagination={tableParams.pagination}
          loading={loading}
          onChange={handleTableChange}
        />
      </Card>
  )
}

export default ResumeTableCard;
