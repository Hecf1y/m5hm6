import { Breadcrumb, Layout, theme } from "antd";
import { Link, Outlet, useMatches } from "react-router-dom";
import { AppHeader } from "./header";
import { AppFilters } from "./app-filters";

const { Content, Footer } = Layout;

export function AppLayout() {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const currentYear = new Date().getFullYear();
  const matches = useMatches();

  const crumbMatches = matches.filter((match) => match.handle?.crumb);

  const items = crumbMatches.map((match, index) => {
    const isLast = index === crumbMatches.length - 1;
    return {
      title: isLast ? (
        match.handle.crumb
      ) : (
        <Link to={match.pathname}>{match.handle.crumb}</Link>
      ),
    };
  });

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <AppHeader />

      <Content style={{ padding: "0 48px" }}>
        <Breadcrumb style={{ margin: "16px 0" }} items={items} />

        <AppFilters />

        <div
          style={{
            background: colorBgContainer,
            minHeight: 280,
            padding: 24,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </div>
      </Content>

      <Footer style={{ textAlign: "center" }}>
        FlowerShop ©{currentYear} Created by [name]
      </Footer>
    </Layout>
  );
}
