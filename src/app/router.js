import { createBrowserRouter, redirect } from "react-router-dom";
import { AppLayout } from "../components/layout";

import { Catalog } from "../pages/catalog";
import { Cart } from "../pages/cart";
import { Favorites } from "../pages/favorites";
import { Orders } from "../pages/orders";
import { Auth } from "../pages/auth";
import { NotFound } from "../pages/notFound";

import { routeConfig } from "../config/route-config";

export const routes = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      {
        index: true,
        loader: () => redirect(`/${routeConfig.catalog}`),
      },
      {
        path: routeConfig.catalog,
        Component: Catalog,
        handle: { crumb: "Каталог" },
      },
      {
        path: routeConfig.cart,
        Component: Cart,
        handle: { crumb: "Корзина" },
      },
      {
        path: routeConfig.favorites,
        Component: Favorites,
        handle: { crumb: "Избранное" },
      },
      {
        path: routeConfig.orders,
        Component: Orders,
        handle: { crumb: "Заказы" },
      },
      {
        path: routeConfig.auth,
        Component: Auth,
        handle: { crumb: "Авторизация" },
      },
      { path: "*", Component: NotFound },
    ],
  },
]);
