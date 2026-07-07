import React, { memo } from 'react';
import { HeaderLeft, HeaderRight, HeaderWrapper } from './style';
import { FC } from 'react';
import headerTitles from '@/assets/data/header-titles.json';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { NavLink } from 'react-router-dom';
interface IProps {
  children?: React.ReactNode;
}
const AppHeader: FC<IProps> = () => {
  function showItem(item: any) {
    if (item.type === 'path') {
      return (
        <NavLink
          to={item.link}
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          {item.title}
          <i className="icon sprite_01"></i>
        </NavLink>
      );
    } else {
      return (
        <a href={item.link} rel="noreferrer" target="_blank">
          {item.title}
        </a>
      );
    }
  }
  return (
    <HeaderWrapper>
      <div className="content wrap-v1">
        <HeaderLeft>
          <a className="logo sprite_01" href="/">
            网易云音乐
          </a>
          <div className="title-list">
            {headerTitles.map((item) => {
              return (
                <div key={item.title} className="item">
                  {showItem(item)}
                </div>
              );
            })}
          </div>
        </HeaderLeft>
        <HeaderRight>
          <span className="input">
            <Input
              className="search"
              style={{ borderRadius: 32 }}
              placeholder="音乐/视频/电台/用户"
              prefix={<SearchOutlined />}
            />
          </span>
          <span className="center">创作者中心</span>
          <span className="login">登录</span>
        </HeaderRight>
      </div>
      {/* 红色分割线 */}
      <div className="divider"></div>
    </HeaderWrapper>
  );
};
export default memo(AppHeader);
