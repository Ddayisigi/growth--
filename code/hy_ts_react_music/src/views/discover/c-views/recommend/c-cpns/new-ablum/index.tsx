import React, { ComponentRef, memo, useCallback, useRef } from 'react';
import { Carousel } from 'antd';
import { FC } from 'react';
import { AlbumWrapper } from './style';
import AreaHeaderV1 from '@/components/area-header-v1';
import { shallowEqualApp, useAppSelector } from '@/store';
import NewAlbumItem from '@/components/new-album-item';
import { throttle } from 'lodash';
interface IProps {
  children?: React.ReactNode;
}

const NewAlum: FC<IProps> = () => {
  const { newAlbums } = useAppSelector(
    (state) => ({
      newAlbums: state.recommend.newAlbums
    }),
    shallowEqualApp
  );
  const bannerRef = useRef<ComponentRef<typeof Carousel>>(null);
  // 实际切换逻辑
  const handlePrev = useCallback(() => {
    bannerRef.current?.prev();
  }, []);

  const handleNext = useCallback(() => {
    bannerRef.current?.next();
  }, []);

  // 节流版本：300ms 内最多执行一次
  const handlePrevClick = useCallback(
    throttle(handlePrev, 2000, { leading: true, trailing: false }),
    [handlePrev]
  );
  const handleNextClick = useCallback(
    throttle(handleNext, 2000, { leading: true, trailing: false }),
    [handleNext]
  );
  return (
    <AlbumWrapper>
      <AreaHeaderV1 title="新碟上架" moreLink="/discover/ablum" />
      <div className="content">
        <button
          className="arrow arrow-left sprite_02"
          onClick={handlePrevClick}
        ></button>
        <div className="banner">
          <Carousel dots={false} speed={2000} ref={bannerRef}>
            {[0, 1].map((item) => {
              return (
                // 一次遍历5个
                <div key={item}>
                  <div className="album-list">
                    {newAlbums.slice(item * 5, (item + 1) * 5).map((albums) => {
                      return <NewAlbumItem key={albums.id} info={albums} />;
                    })}
                  </div>
                </div>
              );
            })}
          </Carousel>
        </div>
        <button
          className="arrow arrow-right sprite_02"
          onClick={handleNextClick}
        ></button>
      </div>
    </AlbumWrapper>
  );
};
export default memo(NewAlum);
