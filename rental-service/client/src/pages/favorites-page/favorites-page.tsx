import { FullOffer } from "../../types/offer";
import { getFavoritesOffers} from "../../utils";
import { FavoritesCardList } from "../../components/favorites-card-list/favorites-card-list";
import Header from "../../components/header/header";

type FavoritesPageProps = {
    offersList: FullOffer[];
};

// группировка избранных по городам
function groupByCity(favorites: FullOffer[]) {
    const result: Record<string, FullOffer[]> = {};
    favorites.forEach((offer) => {
        const city = offer.city.name;
        if (!result[city]) result[city] = [];
        result[city].push(offer);
    });
    return result;
}

export default function FavoritesPage({ offersList }: FavoritesPageProps) {
    const favoritesOffers = getFavoritesOffers(offersList) ?? [];
    const groupedFavorites = groupByCity(favoritesOffers);


    // Пустые избранные
    if (favoritesOffers.length === 0) {
        return (
            <div className="page page--favorites-empty">
                <Header />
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
            </div>
        );
    }

    // Есть избранные
    return (
        <div className="page">
            <Header />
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
                                    <FavoritesCardList offersList={offers} />
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </main>
        </div>
    );
}