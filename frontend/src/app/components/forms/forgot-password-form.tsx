import React from 'react'
import {Button, Form, FormProps, Input} from "antd";
import {CheckSquareOutlined, LockOutlined, UserOutlined} from "@ant-design/icons";
import {ModalFormProps} from "@/app/components/forms/types";
import {forgotPassword, SignFormData} from "@/app/_api/auth";
import {useNotification} from "@/app/ui/use-notification";

const ForgotPasswordForm: React.FC<ModalFormProps> = ({onSuccess}) => {
  const [form] = Form.useForm<SignFormData>();
  const onFinish: FormProps<SignFormData>['onFinish'] = (values) => {
    forgotPassword(values)
      .then(() => {
        useNotification().success('密码重设成功')
        onSuccess();
      })
      .catch(err => {
        useNotification().error(err.response.data?.message ?? '密码重设失败');
      })
  }
  return (
      <Form
        form={form}
        onFinish={onFinish}
        layout="vertical"
      >
        <Form.Item
          name="username"
          rules={[
            {
              required: true,
              message: '请输入重置密码的账号名'
            }
          ]}
          hasFeedback
        >
          <Input
            prefix={<UserOutlined />}
            placeholder="请输入账号"
          />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[
            {
              required: true,
              message: '请输入重置的密码'
            }
          ]}
          hasFeedback
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="请输入密码"
          />
        </Form.Item>
        <Form.Item
          name="confirm"
          dependencies={['password']}
          rules={[
            {
              required: true,
              message: '请输入确认重置的密码'
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject('密码不匹配');
              }
            })
          ]}
          hasFeedback
        >
          <Input.Password
            prefix={<CheckSquareOutlined />}
            placeholder="请再次输入密码"
          />
        </Form.Item>
        <Form.Item
          style={{ marginBottom: 0 }}
        >
          <Button
            block
            type="primary"
            htmlType="submit"
          >
            重 置
          </Button>
        </Form.Item>
      </Form>
  )
};

export default ForgotPasswordForm;
