import React, { memo } from 'react'
import type { FC, ReactNode } from 'react'
import { RankingItemWrapper } from './style'
import { getImageSize } from '@/utils/format'
import { useDispatch } from 'react-redux'
// import { fetchCurrentSongAction } from '@/pages/player/store'

export interface IProps {
  children?: ReactNode
  itemData: any
}

const RankingItem: FC<IProps> = (props) => {
  // 父组件传递过来的数据（解构赋值）
  const { itemData } = props
  const { tracks = [] } = itemData

  const dispatch = useDispatch()

  // function handlePlayClick(id: number) {
  //   dispatch(fetchCurrentSongAction(id) as any)
  // }

  return (
    <RankingItemWrapper>
      {/* 头部 */}
      <div className="header">
        <div className="image">
          <img src={getImageSize(itemData.coverImgUrl, 80)} alt="" />
          <a href="" className="sprite_cover"></a>
        </div>
        <div className="info">
          <div className="name">{itemData.name}</div>
          <div>
            <button className="sprite_02 btn play"></button>
            <button className="sprite_02 btn favor"></button>
          </div>
        </div>
      </div>
      {/* 具体数据 */}
      <div className="list">
        {tracks.slice(0, 10).map((item: any, index: number) => {
          return (
            <div className="item" key={index}>
              <div className="index">{index + 1}</div>
              <div className="info">
                <div className="name">{item.name}</div>
                <div className="operator">
                  <button
                    className="btn sprite_02 play"
                    // onClick={() => handlePlayClick(item.id)}
                  ></button>
                  <button className="btn sprite_icon2 addto"></button>
                  <button className="btn sprite_02 favor"></button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {/* 底部 */}
      <div className="footer">
        <a href="#/discover/ranking">查看全部 &gt;</a>
      </div>
    </RankingItemWrapper>
  )
}

export default memo(RankingItem)
