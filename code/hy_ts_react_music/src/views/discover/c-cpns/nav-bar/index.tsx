import React, { memo } from 'react';
import { FC } from 'react';
import { NavWrapper } from './style';
import { discoverMenu } from '@/assets/data/local-data';
import { NavLink } from 'react-router-dom';

interface IProps {
  children?: React.ReactNode;
}

const example: FC<IProps> = () => {
  return (
    <NavWrapper>
      <div className="wrap-v1 nav">
        {discoverMenu.map((item) => {
          return (
            <div className="item" key={item.title}>
              <NavLink to={item.link}>{item.title}</NavLink>
            </div>
          );
        })}
      </div>
    </NavWrapper>
  );
};
export default memo(example);
