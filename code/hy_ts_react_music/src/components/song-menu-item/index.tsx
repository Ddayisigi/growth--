import React, { memo } from 'react';

import { FC } from 'react';
import { MenuItemWrapper } from './style';
import { formatCount, getImageUrlSize } from '@/utils/format';

interface IProps {
  children?: React.ReactNode;
  info: any;
}

const SongMenuItem: FC<IProps> = (props) => {
  const { info } = props;
  return (
    <MenuItemWrapper>
      <div className="top">
        <img
          className="image"
          src={getImageUrlSize(info.picUrl, 140)}
          alt={info.typeTitle}
        />
        <div className="cover sprite_cover">
          <div className="info sprite_cover">
            <span>
              <i className="sprite_icon headset"></i>
              {formatCount(info.playCount)}
            </span>
            <i className="play sprite_icon"></i>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="title">{info.name}</div>
      </div>
    </MenuItemWrapper>
  );
};
export default memo(SongMenuItem);
