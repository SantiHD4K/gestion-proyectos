import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { GuestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [GuestGuard],
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },

  {
    path: 'projects',
    canActivate: [AuthGuard],
    loadChildren: () => import('./projects/projects.module').then(m => m.ProjectsModule)
  },

  {
    path: 'tasks',
    canActivate: [AuthGuard],
    loadChildren: () => import('./tasks/tasks.module').then(m => m.TasksModule)
  },

  { path: '', pathMatch: 'full', redirectTo: 'auth/login' },
  { path: '**', redirectTo: 'auth/login' }
];
