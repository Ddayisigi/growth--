import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counter';
import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import recommendReducer from '@/views/discover/c-views/recommend/store/recommend';
const store = configureStore({
  reducer: {
    counter: counterReducer,
    recommend: recommendReducer
  },
  devTools: process.env.NODE_ENV !== 'production'
});

type IRootState = ReturnType<typeof store.getState>;
type IDispatch = typeof store.dispatch;

// React Redux 9.1.0+ 支持 withTypes 方法
export const useAppSelector = useSelector.withTypes<IRootState>();
export const useAppDispatch = useDispatch.withTypes<IDispatch>();
export const shallowEqualApp = shallowEqual;
export default store;
