import { createRootRoute, createRoute, createRouter, Outlet, Link } from '@tanstack/react-router';
import { Layout, Menu, Typography } from 'antd';
import { HomeOutlined, HeartOutlined, CalendarOutlined, DashboardOutlined, AppleOutlined } from '@ant-design/icons';
import RecipesPage from './pages/RecipesPage';
import MyRecipesPage from './pages/MyRecipesPage';
import MealPlanPage from './pages/MealPlanPage';
import HealthDashboardPage from './pages/HealthDashboardPage';
import './router.css'; 

const { Title } = Typography;

const RootLayout = () => {
  const handleLogoClick = () => {
    window.location.href = '/recipes';
  };

  return (
    <Layout className="app-layout">
      <Layout.Sider width={250} theme="light" className="sider">
        <div className="logo-container" onClick={handleLogoClick}>
          <AppleOutlined className="logo-icon" />
          <Title level={4} className="logo-title">NutriRecipe</Title>
        </div>
        <Menu
          mode="inline"
          defaultSelectedKeys={['/recipes']}
          style={{ borderRight: 0 }}
          items={[
            { key: '/recipes', icon: <HomeOutlined />, label: <Link to="/recipes">Поиск рецептов</Link> },
            { key: '/my-recipes', icon: <HeartOutlined />, label: <Link to="/my-recipes">Мои рецепты</Link> },
            { key: '/meal-plan', icon: <CalendarOutlined />, label: <Link to="/meal-plan">План питания</Link> },
            { key: '/health', icon: <DashboardOutlined />, label: <Link to="/health">Здоровье</Link> },
          ]}
        />
      </Layout.Sider>
      <Layout className="main-layout">
        <Layout.Header className="main-header">
          <h2 className="main-header-title">Ваш гид по здоровому питанию</h2>
        </Layout.Header>
        <Layout.Content className="main-content">
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
};

const rootRoute = createRootRoute({ component: RootLayout });
const recipesRoute = createRoute({ getParentRoute: () => rootRoute, path: '/recipes', component: RecipesPage });
const myRecipesRoute = createRoute({ getParentRoute: () => rootRoute, path: '/my-recipes', component: MyRecipesPage });
const mealPlanRoute = createRoute({ getParentRoute: () => rootRoute, path: '/meal-plan', component: MealPlanPage });
const healthRoute = createRoute({ getParentRoute: () => rootRoute, path: '/health', component: HealthDashboardPage });

const routeTree = rootRoute.addChildren([recipesRoute, myRecipesRoute, mealPlanRoute, healthRoute]);
export const router = createRouter({ routeTree });