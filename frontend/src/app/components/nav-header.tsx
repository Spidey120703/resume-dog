'use client'

import React from 'react';
import {Flex} from 'antd';
import UserSection from "@/app/components/user-section";
import AppLogo from "@/app/components/app-logo";
import NavMenu from "@/app/components/nav-menu";

const NavHeader: React.FC = () => {

  return (
      <Flex align="center">
        <AppLogo />
        <NavMenu className="flex-1" />
        <UserSection />
      </Flex>
  );
};

export default NavHeader;
