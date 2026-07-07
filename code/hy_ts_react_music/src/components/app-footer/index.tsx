import React, { memo } from 'react';

import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}

const AppFooter: FC<IProps> = () => {
  return <h2>footer界面搭建</h2>;
};
export default memo(AppFooter);
