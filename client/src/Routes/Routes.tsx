import { createBrowserRouter } from "react-router";
import App from "../App";
import HomePage from "../Pages/HomePage/HomePage";
import CatalogPage from "../Pages/CatalogPage/CatalogPage";
import ProductDetailsPage from "../Pages/ProductDetailsPage/ProductDetailsPage";
import LoginPage from "../Pages/LoginPage/LoginPage";
import Register from "../Pages/RegisterPage/RegisterPage";
import AccountPage from "../Pages/AccountPage/AccountPage";
import ErrorTestPage from "../Pages/ErrorPages/ErrorTestPage";
import ErrorPage from "../Pages/ErrorPages/ErrorPage";
import BasketPage from "../Pages/BasketPage/BasketPage";
import CheckoutPage from "../Pages/CheckoutPage/CheckoutPage";

export const router = createBrowserRouter([
    {
        path:'/',
        element: <App />,
        children: [
            {path: '', element: <HomePage />},
            {path: '/catalog', element: <CatalogPage />},
            {path: '/catalog/:id', element: <ProductDetailsPage />},
            {path: '/basket', element: <BasketPage />},
            {path: '/checkout', element: <CheckoutPage />},
            {path: '/login', element: <LoginPage />},
            {path: '/register', element: <Register />},
            {path: '/account', element: <AccountPage />},
            {path: '/errortest', element: <ErrorTestPage />},
            {path: '/error/:id', element: <ErrorPage />},
        ]
    }
])