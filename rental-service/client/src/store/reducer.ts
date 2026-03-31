import { createReducer } from "@reduxjs/toolkit";
import { AuthorizationStatus, CITIES_LOCATION } from "../const";
import { changeCity, offersCityList, fetchOffers, setError, setOffersDataLoadingStatus } from "./action";
import { getCity } from "../utils";
import { CityOffer, OffersList } from "../types/offer";
import {requireAuthorization} from "./action";
import { AuthorizationStatusType } from "../types/authorization-status";
import { toogleFavoriteOffer } from "./action";

const defaultCity = getCity('Paris', CITIES_LOCATION);

export type InitialState = {
    city: CityOffer | undefined;
    offers: OffersList[];
    authorizationStatus: AuthorizationStatusType;
    userData: {
        email: string;
        avatar: string;
        isPro: boolean;
    } | null;
    error: string | null;
    isOffersDataLoading: boolean;
};
const initialState: InitialState = {
    city: defaultCity,
    offers: [],
    authorizationStatus: AuthorizationStatus.Unknown,
    userData: null,
    error: null,
    isOffersDataLoading: false,
};
const reducer = createReducer(initialState, (builder) => {
    builder
        .addCase(changeCity, (state, action) => {
            state.city = action.payload;
        })
        .addCase(setOffersDataLoadingStatus, (state, action) => {
            state.isOffersDataLoading = action.payload;
        })
        .addCase(offersCityList, (state, action) => {
            state.offers = action.payload;
        })
        .addCase(setError, (state, action) => {
            state.error = action.payload;
        })
        .addCase(fetchOffers.pending, (state) => {
            state.isOffersDataLoading = true;
        })
        .addCase(fetchOffers.fulfilled, (state, action) => {
            state.offers = action.payload;
            state.isOffersDataLoading = false;
        })
        .addCase(fetchOffers.rejected, (state) => {
            state.isOffersDataLoading = false;
        })
        .addCase(requireAuthorization, (state, action) => {
            state.authorizationStatus = action.payload;
        })
        

        .addCase(toogleFavoriteOffer, (state, action) => {
            const updatedOffer = action.payload;

            state.offers = state.offers.map((offer) =>
                offer.id === updatedOffer.id
                    ? { ...offer, isFavorite: updatedOffer.isFavorite }
                    : offer
            );
        });
});

export {reducer};