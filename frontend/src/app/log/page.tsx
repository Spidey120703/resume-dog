'use client'

import React from "react";
import {Divider} from "antd";

interface LogItem {
  date: string;
  content: string;
}

const logList: LogItem[] = [
  {
    date: '2025-12-27',
    content: `实现了大概功能`,
  },
  {
    date: '2026-01-20',
    content: `实现了 1.0 版本完整功能`,
  },
]

const HomePage: React.FC = () => {
  return (
      <div className="max-w-screen-xl mx-auto p-5 leading-6 text-[16px]">
        {
          logList.map((log: LogItem) => (
            <React.Fragment key={log.date}>
              <Divider styles={{ rail: {borderColor: 'rgb(0, 117, 255)' }}}>{log.date}</Divider>
              {
                log.content
                  .split('\n')
                  .map((line: string, index: number) => <p key={index}>{line}</p>)
              }
            </React.Fragment>
          ))
        }
      </div>
  )
}

export default HomePage
