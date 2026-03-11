// src/pages/offer-page/offer-page.tsx
import React, { useEffect, useState } from "react";
import { FullOffer, OffersList } from "../../types/offer";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ReviewsForm } from "../../components/reviews-form/reviews-form";
import ReviewsList from "../../components/reviews-list/reviews-list";
import Map from "../../components/map/map";
import PageNotFound from "../page-not-found/page-not-found";
import Logo from "../../components/logo/logo";
import CitiesCardList from "../../components/cities-card-list/cities-card-list";
import { Review } from "../../types/reviews";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { getAuthorizationStatus } from "../../store/selectors";
import { AppRoute, AuthorizationStatus, APIRoute } from "../../const";
import { logoutAction, toggleFavoriteOfferAction } from "../../store/api-action";
import { getUserEmail } from "../../services/token";
import { api } from "../../store";

export default function OfferPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const offers = useAppSelector((state) => state.offers ?? []);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const isAuth = authorizationStatus === AuthorizationStatus.Auth;
  const userEmail = isAuth ? getUserEmail() : "";

  const [offer, setOffer] = useState<FullOffer | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOfferId, setSelectedOfferId] = useState<string | undefined>(undefined);

  const offerFromStore = offers.find((o) => String(o.id) === id) ?? null;

  const makeFullOfferFromList = (o: OffersList): FullOffer => ({
    id: o.id,
    title: o.title,
    type: o.type,
    price: o.price,
    city: o.city,
    location: o.location,
    isFavorite: o.isFavorite,
    isPremium: o.isPremium,
    rating: o.rating,
    description: "",
    bedrooms: 0,
    goods: [],
    host: { name: "", avatarUrl: "", isPro: false },
    images: o.previewImage ? [o.previewImage] : [],
    maxAdults: 0,
  });

  useEffect(() => {
    if (!id) {
      setIsLoading(false);
      return;
    }

    const fetchOfferAndReviews = async () => {
      setIsLoading(true);
      try {
        const offerResponse = await api.get<FullOffer>(`${APIRoute.Offers}/${id}`);
        setOffer(offerResponse.data);

        const reviewsResponse = await api.get<Review[]>(`${APIRoute.Comments}/${id}`);
        setReviews(
          reviewsResponse.data.map((r) => ({
            ...r,
            user: r.user ?? { name: "Anonymous", avatarUrl: "/img/avatar.svg", isPro: false },
          }))
        );
      } catch {
        setOffer(offerFromStore ? makeFullOfferFromList(offerFromStore) : null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOfferAndReviews();
  }, [id, offerFromStore]);

  const effectiveOffer = offer ?? (offerFromStore ? makeFullOfferFromList(offerFromStore) : null);

  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [
      {
        ...newReview,
        user: { name: userEmail || "You", avatarUrl: "/img/avatar.svg", isPro: false },
        date: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const handleAuthButtonClick = (event: React.MouseEvent) => {
    event.preventDefault();
    if (isAuth) {
      dispatch(logoutAction()).then(() => navigate(AppRoute.Login));
      return;
    }
    navigate(AppRoute.Login);
  };

  // Обработчик кнопки "Избранное"
  const handleFavoriteClick = () => {
    if (!isAuth) return navigate(AppRoute.Login);
    if (!effectiveOffer) return;

    dispatch(toggleFavoriteOfferAction({
      offerId: String(effectiveOffer.id),
      status: effectiveOffer.isFavorite ? 0 : 1
    }));

    setOffer({ ...effectiveOffer, isFavorite: !effectiveOffer.isFavorite });
  };

  if (isLoading) return <div>Loading...</div>;
  if (!effectiveOffer) return <PageNotFound />;

  const ratingPercent = Math.round(effectiveOffer.rating * 20);

  const nearOffers = offers
    .filter((o) => String(o.id) !== String(effectiveOffer.id) && o.city.name === effectiveOffer.city.name)
    .slice(0, 3);

  const nearOffersList: OffersList[] = nearOffers.map((o) => ({
    id: o.id,
    title: o.title,
    type: o.type,
    price: o.price,
    isPremium: o.isPremium,
    rating: o.rating,
    previewImage: o.previewImage,
    city: o.city,
    location: o.location,
    isFavorite: o.isFavorite ?? false,
  }));

  const city = {
    lat: effectiveOffer.city.location.latitude,
    lng: effectiveOffer.city.location.longitude,
    zoom: effectiveOffer.city.location.zoom,
  };

  const points = [
    { id: effectiveOffer.id, title: effectiveOffer.title, lat: effectiveOffer.location.latitude, lng: effectiveOffer.location.longitude },
    ...nearOffers.map((o) => ({ id: o.id, title: o.title, lat: o.location.latitude, lng: o.location.longitude }))
  ];

  const handleListItemHover = (offerId: string | undefined) => setSelectedOfferId(offerId);

  return (
    <div className="page">
      {/* --- HEADER --- */}
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left"><Logo /></div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <div className="header__nav-link header__nav-link--profile">
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">{isAuth ? userEmail : ""}</span>

                    {/* FAVORITES COUNTER */}
                    {isAuth && (
                      <Link
                        to={AppRoute.Favorites}
                        className="header__favorite-count"
                      >
                        {offers.filter(o => o.isFavorite).length}
                      </Link>
                    )}
                  </div>
                </li>

                <li className="header__nav-item">
                  <Link
                    className="header__nav-link"
                    to={AppRoute.Login}
                    onClick={handleAuthButtonClick}
                  >
                    <span className="header__signout">{isAuth ? "Sign out" : "Sign in"}</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* --- MAIN --- */}
      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {effectiveOffer.images.filter(Boolean).map((src, i) => (
                <div className="offer__image-wrapper" key={i}>
                  <img className="offer__image" src={src} alt="Photo studio" />
                </div>
              ))}
            </div>
          </div>

          <div className="offer__container container">
            <div className="offer__wrapper">
              {effectiveOffer.isPremium && (
                <div className="offer__mark"><span>Premium</span></div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{effectiveOffer.title}</h1>
                {isAuth && (
                  <button
                    className={`offer__bookmark-button button ${effectiveOffer.isFavorite ? 'offer__bookmark-button--active' : ''}`}
                    type="button"
                    onClick={handleFavoriteClick}
                  >
                    <svg className="offer__bookmark-icon" width="31" height="33">
                      <use xlinkHref="#icon-bookmark"></use>
                    </svg>
                    <span className="visually-hidden">{effectiveOffer.isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
                  </button>
                )}
              </div>

              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: `${ratingPercent}%` }}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{effectiveOffer.rating}</span>
              </div>

              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">{effectiveOffer.type}</li>
                <li className="offer__feature offer__feature--bedrooms">{effectiveOffer.bedrooms} Bedrooms</li>
                <li className="offer__feature offer__feature--adults">Max {effectiveOffer.maxAdults} adults</li>
              </ul>

              <div className="offer__price">
                <b className="offer__price-value">€{effectiveOffer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>

              <div className="offer__inside">
                <h2 className="offer__inside-title">What's inside</h2>
                <ul className="offer__inside-list">
                  {effectiveOffer.goods.map((item) => <li className="offer__inside-item" key={item}>{item}</li>)}
                </ul>
              </div>

              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div className={`offer__avatar-wrapper user__avatar-wrapper ${effectiveOffer.host.isPro ? "offer__avatar-wrapper--pro" : ""}`}>
                    {effectiveOffer.host.avatarUrl ? (
                      <img className="offer__avatar user__avatar" src={effectiveOffer.host.avatarUrl} width={74} height={74} alt="Host avatar" />
                    ) : (
                      <div className="offer__avatar user__avatar" />
                    )}
                  </div>
                  <span className="offer__user-name">{effectiveOffer.host.name}</span>
                  {effectiveOffer.host.isPro && <span className="offer__user-status">Pro</span>}
                </div>
                <div className="offer__description">
                  <p className="offer__text">{effectiveOffer.description}</p>
                </div>
              </div>

              <section className="offer__reviews reviews">
                <ReviewsList reviews={reviews} />
                {isAuth && <ReviewsForm offerId={String(effectiveOffer.id)} onAddReview={handleAddReview} />}
              </section>
            </div>
          </div>

          <section className="offer__map map">
            <Map city={city} points={points} selectedPointId={selectedOfferId} />
          </section>
        </section>

        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <CitiesCardList offersList={nearOffersList} onListItemHover={handleListItemHover} />
          </section>
        </div>
      </main>
    </div>
  );
}