import React from 'react'
import {Button, Form, FormProps, Input} from "antd";
import {LockOutlined, UserOutlined} from "@ant-design/icons";
import {SignFormData} from "@/app/_api/auth";
import {useNotification} from "@/app/ui/use-notification";
import {useUserStore} from "@/app/_stores/user-store";
import {ModalFormProps} from "@/app/components/forms/types";
import {useResumeRecordStore} from "@/app/resume/_stores/resume-record-store";
import {useResumeFormDataStore} from "@/app/resume/_stores/resume-form-data-store";
import {useResumeConfigStore} from "@/app/resume/_stores/resume-config-store";

const SignInForm: React.FC<ModalFormProps> = ({onSuccess}) => {
  const loadResumeData = useResumeRecordStore((state) => state.loadData);
  const resumeFormData = useResumeFormDataStore((state) => state.resumeFormData);
  const setResumeFormData = useResumeFormDataStore((state) => state.setResumeFormData);
  const config = useResumeConfigStore((state) => state.config);
  const setConfig = useResumeConfigStore((state) => state.setConfig);

  const signIn = useUserStore((state) => state.signIn);
  const [form] = Form.useForm<SignFormData>();
  const onFinish: FormProps<SignFormData>['onFinish'] = (values) => {
    signIn(values.username, values.password)
      .then(() => {
        useNotification().success('登录成功');
        if (!resumeFormData || !config) {
          loadResumeData()
            .then((data) => {
              if (!resumeFormData && !!data?.json?.resume) {
                setResumeFormData(data.json.resume);
              }

              if (!config && !!data?.json?.config) {
                setConfig(data.json.config);
              }
            })
            .catch(() => {
              useNotification().error('简历获取失败');
            });
        }
        onSuccess();
      })
      .catch(err => {
        useNotification().error(err.response.data?.message ?? '登录失败');
      });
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
              message: '请输入登录的账号'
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
              message: '请输入登录的密码'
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
          style={{ marginBottom: 0 }}
        >
          <Button
            block
            type="primary"
            htmlType="submit"
          >
            登 录
          </Button>
        </Form.Item>
      </Form>
  )
};

export default SignInForm;
