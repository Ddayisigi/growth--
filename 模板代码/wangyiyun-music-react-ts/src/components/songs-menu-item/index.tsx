import React, { memo } from 'react'
import type { FC, ReactNode } from 'react'
import { MenuItemWrapper } from './style'

import { formatCount, getImageSize } from '@/utils/format'

export interface IProps {
  itemData: any
  children?: ReactNode
}

const SongMenuItem: FC<IProps> = (props) => {
  // 获取父组件传递过来的数据（解构赋值）
  const { itemData } = props

  return (
    <MenuItemWrapper>
      <div className="top">
        {/* 歌曲图片 */}
        <img src={getImageSize(itemData.picUrl, 140)} alt="" />
        {/* 歌曲描述 */}
        <div className="cover sprite_cover">
          <div className="info sprite_cover">
            <span>
              <i className="sprite_icon headset"></i>
              <span className="count">{formatCount(itemData.playCount)}</span>
            </span>
            <i className="play sprite_icon"></i>
          </div>
        </div>
      </div>
      <div className="bottom">{itemData.name}</div>
    </MenuItemWrapper>
  )
}

export default memo(SongMenuItem)
