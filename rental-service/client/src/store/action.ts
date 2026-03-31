import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import { CityOffer, OffersList } from "../types/offer";
import { AxiosInstance } from "axios";
import { AuthorizationStatusType } from "../types/authorization-status";

const changeCity = createAction('offers/changeCity', (city: CityOffer) => ({
  payload: city
}));

const offersCityList = createAction('offers/offersCityList', (offers: OffersList[]) => ({
  payload: offers
}));

const requireAuthorization = createAction<AuthorizationStatusType>('user/requireAuthorization');
const setOffersDataLoadingStatus = createAction<boolean>('data/setOffersDataLoadingStatus');
const fetchOffers = createAsyncThunk<
  OffersList[],
  undefined,
  { extra: AxiosInstance }
>(
  'data/fetchOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<OffersList[]>('/offers');
    return data;
  }
);

export const favoriteOffer = createAction('offers/favoriteOffer', (offer: OffersList[]) => ({
  payload: offer
}));


export const setUserData = createAction<{ email: string; avatar: string; isPro: boolean } | null>('user/setUserData');

const setError = createAction('setError', (error: string | null) => ({
  payload: error
}));

export const toogleFavoriteOffer = createAction('offers/toogleFavoriteOffer', (offer: OffersList) => ({
  payload: offer
}));

export const setFavoriteOfferDataLoadingStatus = createAction<boolean>('data/setFavoriteOfferDataLoadingStatus');

export { changeCity, setOffersDataLoadingStatus, setError, offersCityList, fetchOffers, requireAuthorization };