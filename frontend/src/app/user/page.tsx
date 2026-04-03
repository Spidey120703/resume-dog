'use client';

import React from "react";
import ResumeTableCard from "@/app/user/components/resume-table-card";
import UserInfoCard from "@/app/user/components/user-info-card";
import {useUserStore} from "@/app/_stores/user-store";
import {Empty} from "antd";

const UserPage: React.FC = () => {
  const user = useUserStore((store) => store.user);
  if (!user) {
    return (
        <div style={{ padding: `6em` }}>
          <Empty description="您目前是匿名状态。" />
        </div>
    )
  }
  return (
    <div className="w-[1280px] mx-auto py-3 flex flex-col gap-3">
      <UserInfoCard />
      <ResumeTableCard />
    </div>
  );
}

export default UserPage;
