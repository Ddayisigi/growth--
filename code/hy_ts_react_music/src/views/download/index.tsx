import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const Download: FC<IProps> = () => {
  return <div>Download</div>;
};
export default memo(Download);
