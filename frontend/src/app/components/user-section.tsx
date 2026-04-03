'use client'

import {Avatar, Button, Dropdown, MenuProps, Modal, Space} from "antd";
import React, {useEffect, useState} from "react";
import {CaretDownOutlined} from "@ant-design/icons";
import {useUserStore} from "@/app/_stores/user-store";
import LoginModal from "@/app/components/login-modal";
import {emitter, ResumeEvent} from "@/app/lib/event-bus";
import {useNotification} from "@/app/ui/use-notification";
import {useRouter} from "next/navigation";
import {useResumeRecordStore} from "@/app/resume/_stores/resume-record-store";

const UserSection: React.FC = () => {
  const router = useRouter();

  const user = useUserStore((state) => state.user);
  const signOut = useUserStore((state) => state.signOut);
  const setResumeData = useResumeRecordStore((state) => state.setData)
  const [loginOpen, setLoginOpen] = useState<boolean>(false);
  const [logoutOpen, setLogoutOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleLogin = () => setLoginOpen(true)
    emitter.on(ResumeEvent.DO_LOGIN, handleLogin);
    return () => emitter.off(ResumeEvent.DO_LOGIN, handleLogin);
  }, []);

  const items: MenuProps['items'] = [
    { key: 'account', label: <div onClick={() => router.push('/user')}>个人中心</div> },
    { key: 'logout', label: <div onClick={() => setLogoutOpen(true)}>退出登录</div> },
  ];

  const handleCancelLogin = () => {
    setLoginOpen(false);
  }

  return (
      <>
        {
          ! user ?
            <Button
              color="primary"
              variant="link"
              size="large"
              onClick={() => setLoginOpen(true)}
            >登录</Button> :
            <Dropdown menu={{ items }}>
              <Space size="middle" className="select-none cursor-pointer">
                <Avatar style={{ verticalAlign: "super" }}>{ user?.username?.charAt(0) }</Avatar>
                <div className="font-bold text-lg min-w-[8rem]">{user?.username}</div>
                <CaretDownOutlined />
              </Space>
            </Dropdown>
        }
        <LoginModal
          open={loginOpen}
          onCancel={handleCancelLogin}
        />
        <Modal
          open={logoutOpen}
          title="退出登录"
          onOk={() => {
            signOut();
            setResumeData(null);
            useNotification().success('成功退出登录', <div>目前编辑的简历不会自动清除，<br/>若想清除，请刷新页面</div>);
            setLogoutOpen(false);
          }}
          onCancel={() => {
            setLogoutOpen(false);
          }}
        >
          <div>确认退出登录吗？</div>
        </Modal>
      </>
  )
}

export default UserSection;
