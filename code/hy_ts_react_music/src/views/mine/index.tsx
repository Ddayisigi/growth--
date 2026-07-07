import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const Mine: FC<IProps> = () => {
  return <div>Mine</div>;
};
export default memo(Mine);
