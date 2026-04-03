'use client'

import React from "react";
import {Button, Divider, Flex, Space} from "antd";
import {useRouter} from "next/navigation";

const HomePage: React.FC = () => {
  const router = useRouter();
  return (
      <Flex vertical align="center" style={{paddingTop: '2rem', paddingBottom: '2rem'}}>
        <h1 className="text-4xl py-8">年轻人都在用的简历制作平台</h1>
        <h3 className="text-lg font-bold">在线制作 · 多份简历 · 云同步 · 一键导出</h3>
        <div className="py-8">
          <Button type="primary" htmlType="submit" size="large" onClick={() => router.push('/resume')}>开始制作</Button>
        </div>
        <Divider dashed style={{borderColor: '#cbd5e1'}} />
        <Space vertical size="middle" className="py-8 text-center text-xl">
          <div>如果您有任何疑问，请加客户QQ群获得及时反馈。</div>
          <div>QQ群1：123456789</div>
          <div>QQ群2：1234567890</div>
        </Space>
      </Flex>
  )
}

export default HomePage;
