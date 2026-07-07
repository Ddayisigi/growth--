import AppFooter from '@/components/app-footer'
import AppHeader from '@/components/app-header'
import React, { memo, Suspense } from 'react'
import type { ReactNode } from 'react'
import { Outlet } from 'react-router-dom'

interface IProps {
  children?: ReactNode
}

const Layout: React.FC<IProps> = (props) => {
  return (
    <div className="layout">
      {/* 导航区域，一级路由 */}
      <AppHeader />

      {/* 二级路由，由于路由组件懒加载，所以等待加载时会需要显示备用加载页面（可以写单独的加载组件，也可以只放一个字符串） */}
      <Suspense fallback="loading...">
        <Outlet />
      </Suspense>

      {/* 底部区域 */}
      <AppFooter></AppFooter>
    </div>
  )
}

export default memo(Layout)
