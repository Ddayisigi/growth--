import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const Playlist: FC<IProps> = () => {
  return <div>歌单</div>;
};
export default memo(Playlist);
