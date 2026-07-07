import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const Artist: FC<IProps> = () => {
  return <div>歌手</div>;
};
export default memo(Artist);
