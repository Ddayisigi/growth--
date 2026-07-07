import React, { memo } from 'react'
import type { ReactNode } from 'react'

interface IProps {
  children?: ReactNode
}

const AppFooter: React.FC<IProps> = (props) => {
  return (
    <div className="nav">
      <h2>底部区域</h2>
    </div>
  )
}

export default memo(AppFooter)
