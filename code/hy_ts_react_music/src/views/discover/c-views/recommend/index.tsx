import { memo, ReactNode, useEffect } from 'react';
import { FC } from 'react';
import { useAppDispatch } from '@/store';
import { fetchRecommendDataAction } from './store/recommend';
import TopBanner from './c-cpns/top-banner';
import { RecommendLeft, RecommendRight, RecommendWrapper } from './style';
import HotRecommend from './c-cpns/hot-recommend';
import NewAlum from './c-cpns/new-ablum';
import TopRanking from './c-cpns/top-ranking';
interface IProps {
  children?: ReactNode;
}

const Recommend: FC<IProps> = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchRecommendDataAction());
  }, []);
  return (
    <RecommendWrapper>
      <TopBanner />
      <div className="content wrap-v2">
        <RecommendLeft>
          <HotRecommend />
          <NewAlum />
          <TopRanking />
        </RecommendLeft>
        <RecommendRight>2</RecommendRight>
      </div>
    </RecommendWrapper>
  );
};
export default memo(Recommend);
