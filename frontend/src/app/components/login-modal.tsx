import React from "react";
import {Modal, Tabs, TabsProps} from "antd";
import SignInForm from "@/app/components/forms/sign-in-form";
import SignUpForm from "@/app/components/forms/sign-up-form";
import ForgotPasswordForm from "@/app/components/forms/forgot-password-form";


export interface LoginModalProps {
  open: boolean;
  onCancel: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({open, onCancel}) => {
  const [activeKey, setActiveKey] = React.useState<string>();
  const items: TabsProps['items'] = [
    {
      key: 'sign-in',
      label: '登录',
      children: <SignInForm onSuccess={() => onCancel()} />,
    },
    {
      key: 'sign-up',
      label: '注册',
      children: <SignUpForm onSuccess={() => setActiveKey('sign-in')} />,
    },
    {
      key: 'forgot-password',
      label: '忘记密码',
      children: <ForgotPasswordForm onSuccess={() => setActiveKey('sign-in')} />,
    },
  ];
  return (
      <Modal
        width={450}
        open={open}
        maskClosable={false}
        footer={null}
        centered
        onCancel={() => onCancel()}
        destroyOnHidden
      >
        <Tabs
          activeKey={activeKey}
          items={items}
          onChange={setActiveKey}
        />
      </Modal>
  )
}

export default LoginModal;
