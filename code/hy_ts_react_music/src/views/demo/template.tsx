import React, { memo } from 'react';
//使用memo进行性能优化
import { FC } from 'react';

interface IProps {
  children?: React.ReactNode;
}
//直接对props进行类型约束
const Template: FC<IProps> = () => {
  return <div>template</div>;
};
export default memo(Template);
