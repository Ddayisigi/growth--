import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}
import { RankingWrapper } from './style';
import AreaHeaderV1 from '@/components/area-header-v1';
import { shallowEqualApp, useAppSelector } from '@/store';
const TopRanking: FC<IProps> = () => {
  const { rankings } = useAppSelector(
    (state) => ({
      rankings: state.recommend.rankings
    }),
    shallowEqualApp
  );
  return (
    <RankingWrapper>
      <AreaHeaderV1 title="排行榜" moreLink="/discover/ranking" />
      <div className="content">
        {rankings.map((item) => {
          return (
            <div className="ranking-item" key={item.id}>
              <img className="image" src={item.coverImgUrl} alt={item.name} />
              <div className="info">
                <p className="name">{item.name}</p>
                <p className="desc">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </RankingWrapper>
  );
};
export default memo(TopRanking);
