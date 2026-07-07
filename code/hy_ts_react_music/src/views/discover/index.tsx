import React, { memo, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { FC } from 'react';
import DiscoverNav from './c-cpns/nav-bar';

interface IProps {
  children?: React.ReactNode;
}

const Discover: FC<IProps> = () => {
  return (
    <div>
      <DiscoverNav />
      <Suspense fallback={<div>loading...</div>}>
        <Outlet />
      </Suspense>
    </div>
  );
};
export default memo(Discover);
