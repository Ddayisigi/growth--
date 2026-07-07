import React, { memo } from 'react';
import type { FC, ReactNode } from 'react';
import { AlbumItemWrapper } from './style';
import { getImageUrlSize } from '@/utils/format';

export interface IProps {
  children?: ReactNode;
  info: any;
}

const NewAlbumItem: FC<IProps> = (props) => {
  const { info } = props;

  return (
    <AlbumItemWrapper>
      <div className="top ">
        <img src={getImageUrlSize(info.picUrl, 100)} alt="" />
        <a href="" className="cover sprite_cover"></a>
      </div>
      <div className="bottom">
        <div className="name">{info.name}</div>
        <div className="artist">{info.artist.name}</div>
      </div>
    </AlbumItemWrapper>
  );
};

export default memo(NewAlbumItem);
