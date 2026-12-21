import type { RouteObject } from 'react-router-dom'
import {
  PublicOnlyRoute,
  PublicShell,
  RequireAuth,
  RequireSystemAdmin,
  RootLayout,
} from './guards'
import { AdminLayout } from '@/layouts/AdminLayout'
import { HomeLayout } from '@/layouts/HomeLayout'
import { MarketingLayout } from '@/layouts/MarketingLayout'
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { HomeDashboardPage } from '@/pages/home/HomeDashboardPage'
import { LandingPage } from '@/pages/LandingPage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PublicHomePage } from '@/pages/PublicHomePage'
import { RegisterPage } from '@/pages/RegisterPage'
import { ServicePage } from '@/pages/ServicePage'

/**
 * Route order matters: `/` (index) is the marketing landing — always first.
 * Public org sites are last via `/:slug` so they never shadow app routes.
 */
export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      {
        element: <MarketingLayout />,
        children: [
          { index: true, element: <LandingPage /> },
          { path: '/services/:service', element: <ServicePage /> },
        ],
      },
      {
        element: <PublicOnlyRoute />,
        children: [
          { path: '/login', element: <LoginPage /> },
          { path: '/register', element: <RegisterPage /> },
        ],
      },
      {
        path: '/home',
        element: <RequireAuth />,
        children: [
          {
            element: <HomeLayout />,
            children: [{ index: true, element: <HomeDashboardPage /> }],
          },
        ],
      },
      {
        path: '/admin',
        element: <RequireAuth />,
        children: [
          {
            element: <RequireSystemAdmin />,
            children: [
              {
                element: <AdminLayout />,
                children: [{ index: true, element: <AdminDashboardPage /> }],
              },
            ],
          },
        ],
      },
      {
        path: '/:slug',
        element: <PublicShell />,
        children: [{ index: true, element: <PublicHomePage /> }],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]