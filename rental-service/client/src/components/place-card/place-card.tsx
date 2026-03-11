import { Link } from "react-router-dom";
import { AppRoute, AuthorizationStatus } from "../../const";
import { getAuthorizationStatus } from "../../store/selectors";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { toggleFavoriteOfferAction } from "../../store/api-action";

type PlaceCardProps = {
  id: string;
  title: string;
  type: string;
  price: number;
  isPremium: boolean;
  previewImage: string;
  rating: number;
  isFavorite: boolean;
  cardClassName: string;
  imgWrapperClass: string;
  imgWidth: number;
  imgHeight: number;

  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

export default function PlaceCard({
  id,
  title,
  type,
  price,
  isPremium,
  isFavorite,
  previewImage,
  rating,
  cardClassName,
  imgWrapperClass,
  imgWidth,
  imgHeight,
  onMouseEnter,
  onMouseLeave
}: PlaceCardProps) {
  const dispatch = useAppDispatch();
  const ratingPercent = Math.round(rating * 20);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const isAuth = authorizationStatus === AuthorizationStatus.Auth;
    const handleFavoriteClick = () => {
    dispatch(toggleFavoriteOfferAction({
      offerId: id,
      status: isFavorite ? 0 : 1
    }));
  };

  return (
    <article
      className={`${cardClassName} place-card`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}

      <div className={`${imgWrapperClass} place-card__image-wrapper`}>
        <Link to={`${AppRoute.Offer}/${id}`}>
          {previewImage ? (
            <img
              className="place-card__image"
              style={{width: '260px', height: '200px'}}
              src={previewImage}
              width={imgWidth}
              height={imgHeight}
              alt="Place image"
            />
          ) : (
            <div className="place-card__image" />
          )}
        </Link>
      </div>

      <div className="place-card__info">
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">€{price}</b>
            <span className="place-card__price-text">/ night</span>
                      {isAuth && (
            <button
              onClick={handleFavoriteClick}
              className={`place-card__bookmark-button ${isFavorite ? 'place-card__bookmark-button--active' : ''} button`}
              type="button"
            >
              <svg className="place-card__bookmark-icon" width="18" height="19">
                <use xlinkHref="#icon-bookmark"></use>
              </svg>
              <span className="visually-hidden">{isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
            </button>
          )}
          </div>
        </div>
        
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: `${ratingPercent}%` }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>

        <h2 className="place-card__name">
          <Link to={`${AppRoute.Offer}/${id}`}>{title}</Link>
        </h2>
        <p className="place-card__type">{type}</p>
      </div>
    </article>
  );
}