import AreaHeaderV1 from '@/components/area-header-v1';
import React, { memo } from 'react';

import { FC } from 'react';
import { RecommendWrapper } from './style';
import { shallowEqualApp, useAppSelector } from '@/store';
import SongMenuItem from '@/components/song-menu-item';

interface IProps {
  children?: React.ReactNode;
}

const HotRecommend: FC<IProps> = () => {
  const { hotRecommends } = useAppSelector(
    (state) => ({
      hotRecommends: state.recommend.hotRecommends
    }),
    shallowEqualApp
  );
  return (
    <RecommendWrapper>
      <div>
        <AreaHeaderV1
          title="热门推荐"
          keywords={['华语', '流行', '摇滚', '民谣', '电子']}
          moreText="更多"
          moreLink="/discover/songs"
        />
      </div>
      <div className="hot-recommend-list">
        {hotRecommends.map((item) => {
          return <SongMenuItem info={item} key={item.picUrl} />;
        })}
      </div>
    </RecommendWrapper>
  );
};
export default memo(HotRecommend);
