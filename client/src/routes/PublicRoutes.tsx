import { lazy } from 'react';

import Loadable from '../components/Loadable';
import Wrapper from '../layout/Wrapper';

// pages
const _Home = Loadable(lazy(() => import('../pages/Home')));
const _ProjectDetails = Loadable(lazy(() => import('../pages/ProjectDetails')));

const _NotFound = Loadable(lazy(() => import('../pages/NotFound')));

const PublicRoutes = {
  path: '/',
  children: [
    {
      path: '/',
      element: <Wrapper hasNavbar={false} children={<_Home />} />
    },
    {
      path: '/projects',
      children: [
        {
          path: ':id',
          element: <Wrapper children={<_ProjectDetails />} />
        }
      ]
    },
    {
      path: '*',
      element: <Wrapper children={<_NotFound />} />
    },
  ]
};

export default PublicRoutes;
