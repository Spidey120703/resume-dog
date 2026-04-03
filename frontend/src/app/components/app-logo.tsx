'use client'

import React from "react";

const AppLogo: React.FC = () => {
  return (
      <div className="flex items-center justify-between px-4 select-none cursor-pointer pr-12">
        <img src="/logo.svg" alt="logo" className="w-[2.5em] h-[2.5em]" />
        <div className="text-2xl ml-4">
          <span className="inline-block w-8 -rotate-6 scale-115">简</span>
          <span className="inline-block w-7.5 rotate-8 scale-108">历</span>
          <span className="inline-block w-8 -rotate-5">狗</span>
        </div>
      </div>
  )
}

export default AppLogo;
