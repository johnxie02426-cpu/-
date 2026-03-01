import { createBrowserRouter } from 'react-router';
import { Root } from './components/Root';
import { DesignSystemPage } from './components/DesignSystemPage';
import { MobilePage } from './components/MobilePage';
import { PCAdminLayout } from './components/pc/PCAdminLayout';
import { PCLoginPage } from './components/pc/PCLoginPage';
import { PCDashboardPage } from './components/pc/PCDashboardPage';
import { PCRepairsPage } from './components/pc/PCRepairsPage';
import { PCUsersPage } from './components/pc/PCUsersPage';
import { PCSettingsPage } from './components/pc/PCSettingsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: DesignSystemPage },
      { path: 'design', Component: DesignSystemPage },
      { path: 'mobile', Component: MobilePage },
    ],
  },
  {
    path: '/pc/login',
    Component: PCLoginPage,
  },
  {
    path: '/pc',
    Component: PCAdminLayout,
    children: [
      { index: true, Component: PCDashboardPage },
      { path: 'repairs', Component: PCRepairsPage },
      { path: 'users', Component: PCUsersPage },
      { path: 'settings', Component: PCSettingsPage },
    ],
  },
]);