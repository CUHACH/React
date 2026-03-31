import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Map from "../../components/map/map";
import CitiesCardList from "../../components/cities-card-list/cities-card-list";
import {CitiesList} from "../../components/cities-list/cities-list";
import Header from "../../components/header/header";
import { SortOptions } from "../../components/sort-options/sort-options";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { getOffersByCity, sortOffersByType } from "../../utils";
import { AppRoute, AuthorizationStatus } from "../../const";
import { getAuthorizationStatus } from "../../store/selectors";
import { logoutAction } from "../../store/api-action";
import { getUserEmail } from "../../services/token";
import { SortOffer } from "../../types/sort";

export default function MainPage() {
  const [selectedOfferId, setSelectedOfferId] = useState<string | undefined>(undefined);
  const [activeSort, setActiveSort] = useState<SortOffer>('Popular');

  const selectedCity = useAppSelector((state) => state.city);
  const offersList = useAppSelector((state) => state.offers);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const isAuth = authorizationStatus === AuthorizationStatus.Auth;

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const selectedCityOffers = selectedCity
    ? getOffersByCity(selectedCity.name, offersList)
    : [];

  const rentalOffersCount = selectedCityOffers.length;

  const defaultCity = { name: 'Amsterdam', location: { latitude: 52.3702, longitude: 4.8952, zoom: 13 } };
  const activeCity = selectedCity ?? defaultCity;

  const city = {
    lat: selectedCityOffers[0]?.location.latitude ?? activeCity.location.latitude,
    lng: selectedCityOffers[0]?.location.longitude ?? activeCity.location.longitude,
    zoom: activeCity.location.zoom,
  };

  const points = selectedCityOffers.map((o) => ({
    id: o.id,
    title: o.title,
    lat: o.location.latitude,
    lng: o.location.longitude,
  }));

  const handleListItemHover = (offerId: string | undefined) => {
    setSelectedOfferId(offerId);
  };

  const handleSortChange = (newSort: SortOffer) => {
    setActiveSort(newSort);
  };

  return (
    <div className="page page--gray page--main">
      <Header />

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>

        <div className="tabs">
          <section className="locations container">
            <CitiesList selectedCity={selectedCity} />
          </section>
        </div>

        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>

              {selectedCityOffers.length === 0 ? (
                <section className="cities__no-places">
                  <div className="cities__status-wrapper tabs__content">
                    <b className="cities__status">No places to stay available</b>
                    <p className="cities__status-description">
                      We could not find any property available at the moment in {activeCity.name}
                    </p>
                  </div>
                </section>
              ) : (
                <>
                  <div className="cities__sorting">
                    <b className="places__found">
                      {rentalOffersCount} places to stay in {activeCity.name}
                    </b>
                    <SortOptions activeSorting={activeSort} onChange={handleSortChange} />
                  </div>

                  <CitiesCardList
                    offersList={sortOffersByType(selectedCityOffers, activeSort)}
                    onListItemHover={handleListItemHover}
                  />
                </>
              )}
            </section>            
            <div className="cities__right-section">
              <section className="cities__map map">
                <Map city={city} points={points} selectedPointId={selectedOfferId} />
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}