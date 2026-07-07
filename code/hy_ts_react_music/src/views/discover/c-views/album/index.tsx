import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const Album: FC<IProps> = () => {
  return <div>新碟上架</div>;
};
export default memo(Album);
