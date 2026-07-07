import React, { memo } from 'react';

import { FC } from 'react';
import { RankingItemWrapper } from './style';
import { getImageUrlSize } from '@/utils/format';
interface IProps {
  children?: React.ReactNode;
  itemData: any;
}

const TopRankingItem: FC<IProps> = (props) => {
  const { itemData } = props;
  return (
    <RankingItemWrapper>
      <div className="header">
        <div className="img">
          <img src={getImageUrlSize(itemData.coverImgUrl, 80)} alt="" />
          <a href="" className="sprite_cover"></a>
        </div>
      </div>
      <div className="info">
        <div className="name">{itemData.name}</div>
        <div>
          <button className="sprite_02 btn play"></button>
          <button className="sprite_02 btn favor"></button>
        </div>
      </div>
      <div className="list"></div>
      <div className="footer"></div>
    </RankingItemWrapper>
  );
};
export default memo(TopRankingItem);
