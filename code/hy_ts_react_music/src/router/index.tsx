import { Navigate, RouteObject } from 'react-router-dom';
import { lazy } from 'react';

// import Recommend from '@/views/discover/c-views/recommend';
// import Album from '@/views/discover/c-views/album';
// import Artist from '@/views/discover/c-views/artist';
// import DjRadio from '@/views/discover/c-views/djradio';
// import TopList from '@/views/discover/c-views/toplist';
//路由懒加载
const Playlist = lazy(() => import('@/views/discover/c-views/playlist'));
const Recommend = lazy(() => import('@/views/discover/c-views/recommend'));
const Album = lazy(() => import('@/views/discover/c-views/album'));
const Artist = lazy(() => import('@/views/discover/c-views/artist'));
const DjRadio = lazy(() => import('@/views/discover/c-views/djradio'));
const TopList = lazy(() => import('@/views/discover/c-views/toplist'));

const Discover = lazy(() => import('@/views/discover'));
const Mine = lazy(() => import('@/views/mine'));
const Focus = lazy(() => import('@/views/focus'));
const Download = lazy(() => import('@/views/download'));
//打包到不同的js文件
const router: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/discover" />
  },
  {
    path: '/discover',
    element: <Discover />,
    children: [
      {
        path: '/discover/recommend',
        element: <Recommend />
      },
      {
        path: '/discover/album',
        element: <Album />
      },
      {
        path: '/discover/artist',
        element: <Artist />
      },
      {
        path: '/discover/djradio',
        element: <DjRadio />
      },
      {
        path: '/discover/toplist',
        element: <TopList />
      },
      {
        path: '/discover/playlist',
        element: <Playlist />
      }
    ]
  },
  {
    path: '/mine',
    element: <Mine />
  },
  {
    path: '/focus',
    element: <Focus />
  },
  {
    path: '/download',
    element: <Download />
  }
];
export default router;
