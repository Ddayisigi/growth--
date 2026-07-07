import React, { memo } from 'react';

import { FC } from 'react';
import { HeaderV1Wrapper } from './style';
import { Link } from 'react-router-dom';

interface IProps {
  children?: React.ReactNode;
  title?: string;
  keywords?: string[];
  moreText?: string;
  moreLink?: string;
}

const AreaHeaderV1: FC<IProps> = (props) => {
  const {
    title = '',
    keywords = [],
    moreText = '更多',
    moreLink = '/'
  } = props;
  return (
    <HeaderV1Wrapper>
      <div className="left">
        <i className="icon sprite_02"></i>
        <h3 className="title">{title}</h3>
        <div className="keyword">
          {keywords?.map((item) => {
            return (
              <div className="item" key={item}>
                <span className="link">{item}</span>
                <span className="divider">|</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="right">
        <Link className="more" to={moreLink || '/recommend'}>
          {moreText || '更多'}
        </Link>
        <i className="icon sprite_02"></i>
      </div>
    </HeaderV1Wrapper>
  );
};
export default memo(AreaHeaderV1);
