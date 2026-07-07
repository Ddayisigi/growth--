import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const example: FC<IProps> = () => {
  return <div>example</div>;
};
export default memo(example);
