import { JSX, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppRoute, AuthorizationStatus } from "../../const";
import {LoginPage} from "../../pages/login-page/login-page";
import PageNotFound from "../../pages/page-not-found/page-not-found";
import MainPage from "../../pages/main-page/main-page";
import LoadingPage from "../loading-page/loading-page";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { fetchOffers } from "../../store/action";


function App(): JSX.Element {
    const dispatch = useAppDispatch();
    const authorizationStatus = useAppSelector((state) => state.authorizationStatus);
    const isQuestionsDataLoading = useAppSelector((state) => state.isOffersDataLoading);

    useEffect(() => {
        dispatch(fetchOffers());
    }, [dispatch]);

    if (authorizationStatus === AuthorizationStatus.Unknown || isQuestionsDataLoading) {
        return (
            <LoadingPage />
        )
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path={AppRoute.Main}
                    element={<MainPage />}
                />
                <Route
                    path={AppRoute.Login}
                    element={<LoginPage />}
                />
                {/* <Route
                    path={`${AppRoute.Offer}/:id`}
                    element={<OfferPage offers={offers} reviews={reviews} />}
                />
                <Route
                    path={AppRoute.Favorites}
                    element={
                        <PrivateRoute
                            authorizationStatus={authorizationStatus}
                        >
                            <FavoritesPage offersList={offersList} />
                        </PrivateRoute>
                    }
                /> */}
                <Route
                    path="*"
                    element={<PageNotFound />}
                />
            </Routes>
        </BrowserRouter>
    )
}

export default App;