import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const Focus: FC<IProps> = () => {
  return <div>Focus</div>;
};
export default memo(Focus);
