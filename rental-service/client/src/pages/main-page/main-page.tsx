import { useState } from "react";
import Map from "../../components/map/map";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { getFavoritesLength, getOffersByCity, sortOffersByType } from "../../utils";
import { CitiesList } from "../../components/cities-list/cities-list";
import { SortOffer } from "../../types/sort";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/logo/logo";
import { SortOptions } from "../../components/sort-options/sort-options";
import CitiesCardList from "../../components/cities-card-list/cities-card-list";
import { AppRoute, AuthorizationStatus } from "../../const";
import { getAuthorizationStatus } from "../../store/selectors";
import { logoutAction } from "../../store/api-action";
import { getUserEmail } from "../../services/token";

export default function MainPage() {
    const [selectedOfferId, setSelectedOfferId] = useState<string | undefined>(undefined);
    const [activeSort, setActiveSort] = useState<SortOffer>('Popular');

    const selectedCity = useAppSelector((state) => state.city);
    const offersList = useAppSelector((state) => state.offers);
    const authorizationStatus = useAppSelector(getAuthorizationStatus);
    const isAuth = authorizationStatus === AuthorizationStatus.Auth;
    const userEmail = isAuth ? getUserEmail() : '';

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleAuthButtonClick = (event: React.MouseEvent) => {
        event.preventDefault();
        if (isAuth) {
            dispatch(logoutAction()).then(() => navigate(AppRoute.Login));
            return;
        }
        navigate(AppRoute.Login);
    };

    const selectedCityOffers = selectedCity
        ? getOffersByCity(selectedCity.name, offersList)
        : [];

    const rentalOffersCount = selectedCityOffers?.length;

    const defaultCityLocation = { lat: 52.3702, lng: 4.8952, zoom: 19 };

    const activeCityLat =
        selectedCityOffers[0]?.location.latitude ??
        selectedCity?.location.latitude ??
        defaultCityLocation.lat;

    const activeCityLng =
        selectedCityOffers[0]?.location.longitude ??
        selectedCity?.location.longitude ??
        defaultCityLocation.lng;

    const city = selectedCity
        ? {
            lat: activeCityLat,
            lng: activeCityLng,
            zoom: 13,
        }
        : defaultCityLocation;

    const points = selectedCityOffers.map((o) => ({
        id: o.id,
        title: o.title,
        lat: o.location.latitude,
        lng: o.location.longitude,
    }));

    const handleListItemHover = (offerId: string | undefined) => {
        setSelectedOfferId(offerId);
    };

    const favoriteLength = getFavoritesLength(offersList);
    return (
        <div className="page page--gray page--main">
            <header className="header">
                <div className="container">
                    <div className="header__wrapper">
                        <div className="header__left">
                            <Logo />
                        </div>
                        <nav className="header__nav">
                            <ul className="header__nav-list">
                                <li className="header__nav-item user">
                                    <div className="header__nav-link header__nav-link--profile">
                                        <div className="header__avatar-wrapper user__avatar-wrapper">
                                        </div>
                                        <span className="header__user-name user__name">{isAuth ? userEmail : ''}</span>
                                        <Link to="/favorites">
                                            <span className="header__favorite-count">{favoriteLength}</span>
                                        </Link>

                                    </div>
                                </li>
                                <li className="header__nav-item">
                                    <Link className="header__nav-link" to={AppRoute.Login} onClick={handleAuthButtonClick}>
                                        <span className="header__signout">{isAuth ? 'Sign out' : 'Sign in'}</span>
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>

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
                            <SortOptions activeSorting={activeSort} onChange={(newSorting) => setActiveSort(newSorting)} />
                            <b className="places__found">{rentalOffersCount} places to stay in {selectedCity?.name}</b>
                            <CitiesCardList
                                offersList={sortOffersByType(selectedCityOffers, activeSort)}
                                onListItemHover={handleListItemHover}
                            />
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