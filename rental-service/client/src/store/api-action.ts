import {AxiosInstance} from 'axios';
import {createAsyncThunk} from '@reduxjs/toolkit';
import {AppDispatch, State} from '../types/state.js';
import { OffersList } from '../types/offer.js';
import {favoriteOffer, offersCityList, requireAuthorization, setError, setFavoriteOfferDataLoadingStatus, setOffersDataLoadingStatus} from './action';
import {saveToken, dropToken, getToken, saveUserEmail, dropUserEmail} from '../services/token';
import {APIRoute, AuthorizationStatus, TIMEOUT_SHOW_ERROR} from '../const';
import {AuthData, UserData} from '../types/user-data';
import { store } from './index.js';
import { Review } from '../types/reviews.js';
import { toogleFavoriteOffer } from './action.js';
import { setUserData } from './action';
const fetchOffersAction = createAsyncThunk<void, undefined, {
 dispatch: AppDispatch;
 state: State;
 extra: AxiosInstance;
}>(
 'data/fetchOffers',
 async (_arg, {dispatch, extra: api}) => {
    dispatch(setOffersDataLoadingStatus(true));
   const {data} = await api.get<OffersList[]>(APIRoute.Offers);
   dispatch(setOffersDataLoadingStatus(false));
   dispatch(offersCityList(data));
 },
);

const clearErrorAction = createAsyncThunk(
   'clearError',
   () => {
     setTimeout(
       () => store.dispatch(setError(null)),
       TIMEOUT_SHOW_ERROR,
     );
   },
);
const checkAuthAction = createAsyncThunk<void, undefined, {
   dispatch: AppDispatch;
   state: State;
   extra: AxiosInstance;
 }>(
   'user/checkAuth',
   async (_arg, {dispatch, extra: api}) => {
     // only hit the protected endpoint if we have a token saved
     const token = getToken();
     if (!token) {
       dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
       return;
     }
     try {
       const { data } = await api.get<{email: string}>(APIRoute.Login);
       saveUserEmail(data.email);
       dispatch(requireAuthorization(AuthorizationStatus.Auth));
     } catch {
       dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
     }
   },
 );




 const loginAction = createAsyncThunk<
    UserData,
    AuthData,
    { dispatch: AppDispatch, state: State, extra: AxiosInstance }
> (
    'user/login',
    async ({email, password}, {dispatch, extra: api, rejectWithValue}) => {
        try {
            const {data} = await api.post<{token: string}>(APIRoute.Login, {email, password});
            saveToken(data.token);
            saveUserEmail(email);
            dispatch(requireAuthorization(AuthorizationStatus.Auth));
            dispatch(setUserData({ email: data.email, avatar: data.avatar, isPro: data.isPro }));
            return { email, token: data.token } as any;
        } catch {
            dropToken();
            dropUserEmail();
            dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
            return rejectWithValue("Login failed");
        }
    }
);
const logoutAction = createAsyncThunk<void, undefined, {
 dispatch: AppDispatch;
 state: State;
 extra: AxiosInstance;
}>(
 'user/logout',
 async (_arg, {dispatch, extra: api}) => {
   await api.delete(APIRoute.Logout);
   dropToken();
   dropUserEmail();
   dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
 },
);


export const fetchCommentsAction = createAsyncThunk<
  Review[],
  string,
  { dispatch: AppDispatch; state: State; extra: AxiosInstance }
>(
  'data/fetchComments',
  async (offerId, { extra: api }) => {
    const { data } = await api.get<Review[]>(`${APIRoute.Comments}/${offerId}`);
    return data;
  }
);
export const postCommentAction = createAsyncThunk<
  void,
  { offerId: string; comment: string; rating: number },
  { dispatch: AppDispatch; state: State; extra: AxiosInstance }
>(
  'data/postComment',
  async ({ offerId, comment, rating }, { dispatch, extra: api }) => {
    await api.post(`${APIRoute.Comments}/${offerId}`, { comment, rating });
    dispatch(fetchCommentsAction(offerId));
  }
);
const fetchFavoriteOffersAction = createAsyncThunk<void, undefined, {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
}>(
    'data/fetchFavoriteOffers',
    async (_arg, { dispatch, extra: api }) => {
        dispatch(setFavoriteOfferDataLoadingStatus(true));
        try {
            const { data } = await api.get(APIRoute.Favorite);

            const mappedOffers = data.map((offer: any) => ({
                id: String(offer.id),
                title: offer.title,
                type: offer.type,
                price: offer.price,
                city: offer.city,
                location: offer.location,
                isFavorite: offer.favorite ?? offer.isFavorite,
                isPremium: offer.premium,
                rating: offer.rating,
                previewImage: offer.previewImage,
            }));

            dispatch(favoriteOffer(mappedOffers));
        } finally {
            dispatch(setFavoriteOfferDataLoadingStatus(false));
        }
    },
);
export const toggleFavoriteOfferAction = createAsyncThunk<
  OffersList,
  { offerId: string; status: number },
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>(
  'data/toggleFavoriteOffer',
  async ({ offerId, status }, { dispatch, extra: api }) => {

    const { data } = await api.post(`${APIRoute.Favorite}/${offerId}/${status}`);

    const mappedOffer: OffersList = {
      id: String(data.id),
      title: data.title,
      type: data.type,
      price: data.price,
      city: data.city,
      location: data.location,
      isFavorite: Boolean(data.favorite ?? data.isFavorite),
      isPremium: data.premium,
      rating: data.rating,
      previewImage: data.previewImage,
    };

    dispatch(toogleFavoriteOffer(mappedOffer));

    return mappedOffer;
  }
);
export {fetchOffersAction,clearErrorAction, checkAuthAction, loginAction, logoutAction}