import { Link, useNavigate } from 'react-router-dom';
import Logo from '../logo/logo';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getAuthorizationStatus } from '../../store/selectors';
import { AuthorizationStatus, AppRoute } from '../../const';
import { logoutAction } from '../../store/api-action';
import { getUserEmail } from '../../services/token';
import { getFavoritesLength } from '../../utils';

export default function Header() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const offers = useAppSelector((state) => state.offers);
  const userData = useAppSelector((state) => state.userData);
  const isAuth = authorizationStatus === AuthorizationStatus.Auth;
  const userEmail = isAuth ? getUserEmail() : '';
  const favoriteLength = getFavoritesLength(offers);

  const handleAuthClick = (evt: React.MouseEvent) => {
    evt.preventDefault();

    if (isAuth) {
      dispatch(logoutAction()).then(() => navigate(AppRoute.Login));
      return;
    }

    navigate(AppRoute.Login);
  };

  return (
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
                  <div className="header__avatar-wrapper user__avatar-wrapper" />

                  {isAuth && (
                    <>
                    <div className="header__avatar-wrapper user__avatar-wrapper" >
                    <img src={userData?.avatar} />
                    </div>
                      <span className="header__user-name user__name">
                        {userEmail}
                      </span>
                      
                      <Link to={AppRoute.Favorites}>
                        <span
                          className="header__favorite-count"
                          data-testid="favorites-count"
                        >
                          {favoriteLength}
                        </span>
                      </Link>
                    </>
                  )}
                </div>
              </li><li className="header__nav-item">
                <Link
                  to={AppRoute.Login}
                  onClick={handleAuthClick}
                  className="header__nav-link"
                >
                  <span className="header__signout">
                    {isAuth ? 'Sign out' : 'Sign in'}
                  </span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}