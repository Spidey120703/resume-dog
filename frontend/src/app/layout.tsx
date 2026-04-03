'use client'

import './globals.css'
import 'antd/dist/antd.css'
import React, {KeyboardEventHandler} from "react";
import {ConfigProvider, Layout} from "antd";
import zhCN from 'antd/locale/zh_CN';
import NavHeader from "@/app/components/nav-header";
import dayjs from "dayjs";
import {usePathname, useRouter} from "next/navigation";
import NotificationProvider from "@/app/ui/use-notification";
import _ from "lodash";
import {emitter, ResumeEvent} from "@/app/lib/event-bus";

const { Header, Content, Footer } = Layout;

interface AppLayoutProps {
  children: React.ReactNode
}

const AppLayout: React.FC<AppLayoutProps> = ({children}) => {
  const pathname = usePathname();

  const doSave = _.throttle(() => {
    emitter.emit(ResumeEvent.DO_SAVE);
  }, 800);

  const handleKeyPress: React.KeyboardEventHandler<any> = (e) => {
    if (e.ctrlKey && e.key === 's') {
      doSave();
      e.preventDefault();
      e.stopPropagation();
    }
  }

  return (
      <html lang="zh" onKeyDown={handleKeyPress}>
        <head>
          <meta charSet="utf-8"/>
          <link rel="icon" href="/favicon.svg"/>
          <meta name="viewport" content="width=device-width, initial-scale=1"/>
          <meta name="theme-color" content="#000000"/>
          <meta name="description" content="Resume Dog"/>
          <link rel="apple-touch-icon" href="/logo.svg"/>
          <link rel="manifest" href="/manifest.json"/>
          <title>简历狗 - Resume Dog</title>
        </head>
        <body>
          <ConfigProvider locale={zhCN}>
            <NotificationProvider />
            <Layout>
              <Header style={{ backgroundColor: 'white' }}>
                <NavHeader />
              </Header>
              <Content
                style={{
                  minHeight: `calc(100vh - ${pathname == '/resume' ? 64 : 116 }px)`,
                  backgroundColor: '#f8fafc'
                }}
              >{children}</Content>
              { pathname != '/resume' && (
                <Footer style={{ paddingTop: '.75rem', paddingBottom: '.75rem', backgroundColor: 'white' }}>
                  <div className="text-center text-lg">Copyright © 2025-{dayjs().year()} 简历狗</div>
                </Footer>
              )}
            </Layout>
          </ConfigProvider>
        </body>
      </html>
  )
}

export default AppLayout;
