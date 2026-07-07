import RoutineManagerPage from './pages/RoutineManager';
import HealthHubPage from './pages/HealthHubPage';
import default_tile_image from './assets/default_tile_image.jpeg';

export const appRoutes = [
  {
    path: '/routine-manager',
    name: 'Routine Manager',
    category: 'Productivity',
    description: 'Plan habits, keep the day organized, and track routine progress.',
    image: default_tile_image,
    element: <RoutineManagerPage />,
  },
  {
    path: '/health-hub',
    name: 'Health Hub',
    category: 'Wellness',
    description: 'Explore health-focused content, tools, and quick access panels.',
    image: default_tile_image,
    element: <HealthHubPage />,
  },
];