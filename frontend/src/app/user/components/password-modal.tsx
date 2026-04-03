import {Button, Form, FormProps, Input, Modal} from "antd";
import {CheckSquareOutlined, LockOutlined, UserOutlined} from "@ant-design/icons";
import React from "react";
import {useNotification} from "@/app/ui/use-notification";
import {changePassword, ChangePasswordFormData} from "@/app/_api/user";

export interface PasswordModalProps {
  open: boolean;
  onCancel: () => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ open, onCancel }) => {
  const onFinish: FormProps<ChangePasswordFormData>['onFinish'] = (values) => {
    changePassword(values)
      .then(() => {
        useNotification().success('密码修改成功');
        onCancel();
      })
      .catch(err => {
        useNotification().error(err.response.data?.message ?? '密码修改失败');
      })
  }
  const [form] = Form.useForm<ChangePasswordFormData>();
  return (
      <Modal
        title="修改密码"
        width={450}
        open={open}
        maskClosable={false}
        footer={null}
        centered
        onCancel={() => onCancel()}
        destroyOnHidden
      >
        <Form
          form={form}
          onFinish={onFinish}
          labelCol={{ span: 6 }}
          labelAlign="left"
        >
          <Form.Item
            label="旧密码"
            required
            name="oldPassword"
            rules={[
              {
                required: true,
                message: '请输入旧密码'
              }
            ]}
            hasFeedback
          >
            <Input.Password placeholder="请输入旧密码" />
          </Form.Item>
          <Form.Item
            label="新密码"
            required
            name="newPassword"
            rules={[
              {
                required: true,
                message: '请输入新密码'
              }
            ]}
            hasFeedback
          >
            <Input.Password placeholder="请输入新密码" />
          </Form.Item>
          <Form.Item
            label="确认新密码"
            required
            name="confirm"
            dependencies={['password']}
            rules={[
              {
                required: true,
                message: '请输入确认新密码'
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject('密码不匹配');
                }
              })
            ]}
            hasFeedback
          >
            <Input.Password placeholder="请再次输入新密码" />
          </Form.Item>
          <Form.Item
            style={{ marginBottom: 0 }}
          >
            <Button
              block
              type="primary"
              htmlType="submit"
            >
              修 改
            </Button>
          </Form.Item>
        </Form>
      </Modal>
  )
}

export default PasswordModal;
