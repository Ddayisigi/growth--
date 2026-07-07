import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const DjRadio: FC<IProps> = () => {
  return <div>播客</div>;
};
export default memo(DjRadio);
