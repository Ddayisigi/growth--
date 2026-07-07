import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getBanner,
  getHotRecommend,
  getNewAlbum,
  getPlayListDetail
} from '../service/recommend';

export interface IBannerData {
  targetId: number;
  bigImageUrl: string;
  imageUrl: string;
  targetType: number;
  typeTitle: string;
  s_ctrp: string;
  url: string;
}

//3合一
export const fetchRecommendDataAction = createAsyncThunk(
  'fetchdata',
  (_, { dispatch }) => {
    getBanner().then((res) => {
      dispatch(changeBannersAction(res.banners || []));
    });
    getHotRecommend(8).then((res) => {
      dispatch(changeHotRecommendAction(res.result || []));
    });
    getNewAlbum().then((res) => {
      dispatch(changeNewAlbumsAction(res.albums || []));
    });
  }
);

// export const fetchBannerDataAction = createAsyncThunk(
//   'banners',
//   async (arg, { dispatch }) => {
//     const res = await getBanner();
//     dispatch(changeBannersAction(res.banners || []));
//   }
// );
// export const fetchHotRecommendAction = createAsyncThunk(
//   'hotRecommend',
//   async (_, { dispatch }) => {
//     const res = await getHotRecommend(8);
//     dispatch(changeHotRecommendAction(res.result || []));
//   }
// );
// export const fetchNewAlbumAction = createAsyncThunk(
//   'newAlbum',
//   async (_, { dispatch }) => {
//     const res = await getNewAlbum();
//     dispatch(changeNewAlbumsAction(res.albums || []));
//   }
// );
const rankingIds = [19723756, 3779629, 2884035];
export const fetchRankingDataAction = createAsyncThunk(
  'rankingData',
  (_, { dispatch }) => {
    // for (const id of rankingIds) {
    //   getPlayListDetail(id).then((res) => {
    //     switch (id) {
    //       case 19723756:
    //         console.log('飙升榜', res);
    //         break;
    //       case 3779629:
    //         console.log('新歌榜', res);
    //         break;
    //       case 2884035:
    //         console.log('原创榜', res);
    //         break;
    //     }
    //   });
    // }

    const promises: Promise<any>[] = [];
    for (const id of rankingIds) {
      promises.push(getPlayListDetail(id));
    }
    Promise.all(promises).then((res) => {
      const playlists = res.map((item) => item.playlist);
      console.log('rankingIds', rankingIds);
      dispatch(changeRankingAction(playlists));
    });
  }
);
interface IRecommendState {
  banners: IBannerData[];
  hotRecommends: any[];
  newAlbums: any[];
  rankings: any[];
  // upRanking: any;
  // newRanking: any;
  // originRanking: any;
}

const initialState: IRecommendState = {
  banners: [] as IBannerData[],
  hotRecommends: [] as any[],
  newAlbums: [] as any[],
  rankings: [] as any[]
};
// upRanking: {},
// newRanking: {},
// originRanking: {}

const recommendSlice = createSlice({
  name: 'recommend',
  initialState,
  reducers: {
    changeBannersAction: (state, { payload }) => {
      state.banners = payload;
    },
    changeHotRecommendAction: (state, { payload }) => {
      state.hotRecommends = payload;
    },
    changeNewAlbumsAction: (state, { payload }) => {
      state.newAlbums = payload;
    },
    changeRankingAction: (state, { payload }) => {
      state.rankings = payload;
    }
  }
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(fetchBannerDataAction.pending, () => {
  //       console.log('pending');
  //     })
  //     .addCase(fetchBannerDataAction.fulfilled, (state, { payload }) => {
  //       state.banners = payload;
  //     })
  //     .addCase(fetchBannerDataAction.rejected, () => {
  //       console.log('rejected');
  //     });
  // }
});

export const {
  changeBannersAction,
  changeHotRecommendAction,
  changeNewAlbumsAction,
  changeRankingAction
} = recommendSlice.actions;
export default recommendSlice.reducer;
