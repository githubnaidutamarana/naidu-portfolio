import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Naidu Tamarana — Full Stack Developer · Angular · ASP.NET · Healthcare' },
  // Old URL of the ophthalmology case study — keeps previously shared links working.
  { path: 'projects/ehr-emr-asc-modernization', redirectTo: '/projects/ophthalmology-platform' },
  {
    path: 'projects/:slug',
    loadComponent: () => import('./pages/project-detail/project-detail').then((m) => m.ProjectDetail),
  },
  {
    path: 'demos/:slug',
    loadComponent: () => import('./pages/demo-viewer/demo-viewer').then((m) => m.DemoViewer),
  },
  { path: '**', redirectTo: '' },
];
