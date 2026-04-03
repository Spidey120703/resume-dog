'use client'

import React, {useEffect, useState} from 'react';
import {
  FileTextOutlined,
  HomeOutlined,
  ScheduleOutlined,
} from '@ant-design/icons';
import {MenuProps, Tooltip} from 'antd';
import { Menu } from 'antd';
import Link from "next/link";
import {usePathname} from "next/navigation";

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  {
    label: <Link href="/">主页</Link>,
    key: '/',
    icon: <HomeOutlined />,
  },
  {
    label: <Tooltip placement="bottom" title="在线制作简历，填写内容，导出PDF"><Link href="/resume">简历修改</Link></Tooltip>,
    key: '/resume',
    icon: <FileTextOutlined />,
  },
  {
    label: <Tooltip placement="bottom" title="网站新功能开发和bug修复日志"><Link href="/log">更新日志</Link></Tooltip>,
    key: '/log',
    icon: <ScheduleOutlined />,
  },
];

type NavMenuProps = {
  className?: string;
}

const NavMenu: React.FC<NavMenuProps> = ({ className }) => {
  const pathname = usePathname();
  const [current, setCurrent] = useState(pathname);

  useEffect(() => {
    setCurrent(pathname);
  }, [pathname]);

  const onClick: MenuProps['onClick'] = (e) => {
    setCurrent(e.key);
  };

  return (
      <Menu
        onClick={onClick}
        selectedKeys={[current]}
        mode="horizontal"
        items={items}
        className={className}
        styles={{
          item: {
            fontSize: '1.125rem',
          },
          itemIcon: {
            fontSize: '1.125rem',
          }
        }}
      />
  );
};

export default NavMenu;
