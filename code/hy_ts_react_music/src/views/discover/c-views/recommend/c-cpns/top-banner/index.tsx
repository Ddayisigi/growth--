import { shallowEqualApp, useAppSelector } from '@/store';
import React, { memo, useRef, ComponentRef, useState } from 'react';
import { FC } from 'react';
import { BannerControl, BannerLeft, BannerRight, BannerWrapper } from './style';
import { Carousel } from 'antd';
interface IProps {
  children?: React.ReactNode;
}
//切换时淡入

const TopBanner: FC<IProps> = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { banners } = useAppSelector(
    (state) => ({
      banners: state.recommend.banners
    }),
    shallowEqualApp
  );

  //定义一个Carousel实例的ref
  const bannerRef = useRef<ComponentRef<typeof Carousel>>(null);

  function handlePrevClick() {
    bannerRef.current?.prev();
  }
  function handleNextClick() {
    bannerRef.current?.next();
  }
  function handleBeforeChange(from: number, to: number) {
    setCurrentIndex(to);
  }
  // 获取背景图片
  let bgImage = null;
  if (currentIndex >= 0 && banners.length > 0) {
    bgImage = banners[currentIndex]?.imageUrl + '?imageView&blur=40x20';
  }

  return (
    <BannerWrapper
      style={{
        background: `url(${bgImage}) center center / 6000px`
      }}
    >
      <div className="banner wrap-v2">
        <BannerLeft>
          <Carousel
            autoplay
            dots={false}
            autoplaySpeed={3000}
            beforeChange={handleBeforeChange}
            ref={bannerRef}
            effect="fade"
          >
            {banners.map((item) => {
              return (
                <div className="banner-item" key={item.imageUrl}>
                  <img
                    className="image"
                    src={item.imageUrl}
                    alt={item.typeTitle}
                  />
                </div>
              );
            })}
          </Carousel>
          <ul className="dots">
            {banners.map((item, index) => {
              return (
                <li key={item.imageUrl}>
                  <span
                    // 动态添加 active 类名来实现高亮
                    className={`item ${currentIndex === index ? 'active' : ''}`}
                    // 点击指示点跳转到对应轮播图
                    onClick={() => bannerRef.current?.goTo(index)}
                  ></span>
                </li>
              );
            })}
          </ul>
        </BannerLeft>
        <BannerRight></BannerRight>
        <BannerControl>
          <button
            className="btn left"
            onClick={() => {
              handlePrevClick();
            }}
          ></button>
          <button
            className="btn right"
            onClick={() => {
              handleNextClick();
            }}
          ></button>
        </BannerControl>
      </div>
    </BannerWrapper>
  );
};
export default memo(TopBanner);
