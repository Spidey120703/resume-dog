'use client';

import React, {useEffect, useState} from 'react'
import {Button, Card, Descriptions, DescriptionsProps} from "antd";
import {getUserInfo} from "@/app/_api/user";
import {useNotification} from "@/app/ui/use-notification";
import dayjs from "dayjs";
import PasswordModal from "@/app/user/components/password-modal";

interface UserInfo {
  createAt: string;
  username: string;
  _count: {
    resumes: number;
  };
}

const UserInfoCard: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
    getUserInfo()
      .then(res => {
        setUserInfo(res.data.data as UserInfo);
      })
      .catch(err => {
        useNotification().error(err.response.data.message ?? '获取用户信息失败');
      });
  }, []);

  const items: DescriptionsProps['items'] = [
    {
      key: 'account',
      label: '账号',
      children: `${userInfo?.username}`,
    },
    {
      key: 'registered-at',
      label: '注册时间',
      children: `${dayjs(userInfo?.createAt).format('YYYY-MM-DD HH:mm:ss')}`,
    },
    {
      key: 'resume-count',
      label: '简历数量',
      children: `${userInfo?._count?.resumes ?? '0'}`,
    },
    {
      key: 'change-password',
      label: '修改密码',
      children: <Button type="primary" size="small" onClick={() => setOpen(true)}>修改密码</Button>,
    },
  ];
  return (
      <>
        <Card title="用户信息" variant="borderless">
          <Descriptions items={items} column={2} />
        </Card>
        <PasswordModal open={open} onCancel={() => setOpen(false)} />
      </>
  )
}

export default UserInfoCard;
