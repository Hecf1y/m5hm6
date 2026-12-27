import { Menu, Layout } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { routeConfig } from "../config/route-config";

const items = [
  { key: routeConfig.catalog, label: "Каталог" },
  { key: routeConfig.favorites, label: "Избранное" },
  { key: routeConfig.orders, label: "Заказы" },
  { key: routeConfig.cart, label: "Корзина" },
  { key: routeConfig.auth, label: "Авторизация" },
];

export function AppHeader() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const selectedKey = pathname.split("/")[1] || routeConfig.catalog;

  const onClick = (e) => {
    navigate(`/${e.key}`);
  };

  return (
    <Layout.Header style={{ display: "flex", alignItems: "center" }}>
      <div className="demo-logo" />
      <Menu
        onClick={onClick}
        theme="dark"
        mode="horizontal"
        selectedKeys={[selectedKey]}
        items={items}
        style={{ flex: 1, minWidth: 0 }}
      />
    </Layout.Header>
  );
}
