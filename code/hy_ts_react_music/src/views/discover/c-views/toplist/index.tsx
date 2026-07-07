import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const Toplist: FC<IProps> = () => {
  return <div>排行榜</div>;
};
export default memo(Toplist);
