import {notification, NotificationArgsProps} from "antd";
import React, {useEffect} from "react";

let notificationInstance: ReturnType<typeof notification.useNotification>[0];

export const getNotificationInstance = () => notificationInstance;

const styleFn: NotificationArgsProps['styles'] = ({ props }) => {
  switch (props.type) {
    case 'success':
      return {
        root: {
          backgroundColor: 'rgba(200, 255, 200, 0.3)',
        },
        title: {
          marginBottom: 0,
        }
      } satisfies NotificationArgsProps['styles']
    case 'warning':
      return {
        root: {
          backgroundColor: 'rgba(255, 255, 200, 0.3)',
        },
        title: {
          marginBottom: 0,
        }
      } satisfies NotificationArgsProps['styles']
    case 'error':
      return {
        root: {
          backgroundColor: 'rgba(255, 200, 200, 0.3)',
        },
        title: {
          marginBottom: 0,
        }
      } satisfies NotificationArgsProps['styles']
    case 'info':
      return {
        title: {
          marginBottom: 0,
        }
      } satisfies NotificationArgsProps['styles']
  }
}

export const useNotification = () => ({
  success: (text: React.ReactNode, description?: React.ReactNode) => {
    getNotificationInstance().success({
      title: text,
      description,
      styles: styleFn,
    })
  },
  error: (text: React.ReactNode, description?: React.ReactNode) => {
    getNotificationInstance().error({
      title: text,
      description,
      styles: styleFn,
    })
  },
  info: (text: React.ReactNode, description?: React.ReactNode) => {
    getNotificationInstance().info({
      title: text,
      description,
      styles: styleFn,
    })
  },
  warning: (text: React.ReactNode, description?: React.ReactNode) => {
    getNotificationInstance().warning({
      title: text,
      description,
      styles: styleFn,
    })
  },
})

const NotificationProvider: React.FC = () => {
  const [api, contextHolder] = notification.useNotification({
    top: 88,
  });

  useEffect(() => {
    notificationInstance = api;
  }, []);

  return (
      <>{contextHolder}</>
  )
}

export default NotificationProvider;
