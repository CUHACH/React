import { FavoritesCardList } from "../../components/favorites-card-list/favorites-card-list";
import Logo from "../../components/logo/logo";
import { FullOffer } from "../../types/offer";
import { getFavoritesOffers, getFavoritesLength } from "../../utils";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../hooks";
import { getAuthorizationStatus } from "../../store/selectors";
import { AuthorizationStatus, AppRoute } from "../../const";
import { getUserEmail } from "../../services/token";

type FavoritesPageProps = {
    offersList: FullOffer[];
};

// группировка избранных по городам
function groupByCity(favorites: FullOffer[]) {
    const result: Record<string, FullOffer[]> = {};

    favorites.forEach((offer) => {
        const city = offer.city.name;

        if (!result[city]) {
            result[city] = [];
        }

        result[city].push(offer);
    });

    return result;
}

export default function FavoritesPage({ offersList }: FavoritesPageProps) {
    const favoritesOffers = getFavoritesOffers(offersList) ?? [];
    const groupedFavorites = groupByCity(favoritesOffers);
    const favoriteLength = getFavoritesLength(offersList);

    const authorizationStatus = useAppSelector(getAuthorizationStatus);
    const isAuth = authorizationStatus === AuthorizationStatus.Auth;
    const userEmail = isAuth ? getUserEmail() : "";

    // Когда нет избранных — показываем страницу "пустых" избранных
    if (favoritesOffers.length === 0) {
        return (
            <div className="page page--favorites-empty">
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
                                            <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                                            <span className="header__user-name user__name">{userEmail}</span>
                                            <Link to={AppRoute.Favorites}>
                                                <span className="header__favorite-count">{favoriteLength}</span>
                                            </Link>
                                        </div>
                                    </li>
                                    {isAuth && (
                                        <li className="header__nav-item">
                                            <a className="header__nav-link" href={AppRoute.Login}>
                                                <span className="header__signout">Sign out</span>
                                            </a>
                                        </li>
                                    )}
                                </ul>
                            </nav>
                        </div>
                    </div>
                </header>

                <main className="page__main page__main--favorites page__main--favorites-empty">
                    <div className="page__favorites-container container">
                        <section className="favorites favorites--empty">
                            <h1 className="visually-hidden">Favorites (empty)</h1>
                            <div className="favorites__status-wrapper">
                                <b className="favorites__status">Nothing yet saved.</b>
                                <p className="favorites__status-description">
                                    Save properties to narrow down search or plan your future trips.
                                </p>
                            </div>
                        </section>
                    </div>
                </main>

                <footer className="footer">
                    <a className="footer__logo-link" href="main.html">
                        <img
                            className="footer__logo"
                            src="img/logo.svg"
                            alt="Rent service logo"
                            width="64"
                            height="33"
                        />
                    </a>
                </footer>
            </div>
        );
    }

    return (
        <div className="page">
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
                                        <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                                        <span className="header__user-name user__name">{userEmail}</span>
                                        <Link to={AppRoute.Favorites}>
                                            <span className="header__favorite-count">{favoriteLength}</span>
                                        </Link>
                                    </div>
                                </li>
                                {isAuth && (
                                    <li className="header__nav-item">
                                        <a className="header__nav-link" href={AppRoute.Login}>
                                            <span className="header__signout">Sign out</span>
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="page__main page__main--favorites">
                <div className="page__favorites-container container">
                    <section className="favorites">
                        <h1 className="favorites__title">Saved listing</h1>

                        <ul className="favorites__list">
                            {Object.entries(groupedFavorites).map(([cityName, offers]) => (
                                <li key={cityName} className="favorites__locations-items">
                                    <div className="favorites__locations locations locations--current">
                                        <div className="locations__item">
                                            <a className="locations__item-link" href="#">
                                                <span>{cityName}</span>
                                            </a>
                                        </div>
                                    </div>

                                    {/* карточки только этого города */}
                                    <FavoritesCardList offersList={offers} />
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </main>

            <footer className="footer container">
                <a className="footer__logo-link" href="main.html">
                    <img
                        className="footer__logo"
                        src="img/logo.svg"
                        alt="Rent service logo"
                        width="64"
                        height="33"
                    />
                </a>
            </footer>
        </div>
    );
}