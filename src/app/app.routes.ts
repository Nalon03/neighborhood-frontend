import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { Shell } from './core/layout/shell/shell';

export const routes: Routes = [
  // ── Auth (public, no shell) ────────────────────────────────────────────────
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./domains/auth/components/login/login').then(m => m.Login),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./domains/auth/components/register/register').then(m => m.Register),
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },

  // ── Protected (behind shell + auth guard) ──────────────────────────────────
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    children: [
      // Jobs
      {
        path: 'jobs',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./domains/jobs/components/job-list/job-list').then(m => m.JobList),
          },
          {
            path: 'post',
            loadComponent: () =>
              import('./domains/jobs/components/job-post/job-post').then(m => m.JobPost),
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./domains/jobs/components/job-detail/job-detail').then(m => m.JobDetail),
          },
        ],
      },

      // Workers
      {
        path: 'workers',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./domains/workers/components/worker-list/worker-list').then(
                m => m.WorkerList,
              ),
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./domains/workers/components/worker-profile/worker-profile').then(
                m => m.WorkerProfile,
              ),
          },
        ],
      },

      // Chat
      {
        path: 'chat',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./domains/chat/components/chat-list/chat-list').then(m => m.ChatList),
          },
          {
            path: ':roomId',
            loadComponent: () =>
              import('./domains/chat/components/chat-room/chat-room').then(m => m.ChatRoom),
          },
        ],
      },

      // Profile
      {
        path: 'profile',
        loadComponent: () =>
          import('./domains/profile/components/profile-view/profile-view').then(
            m => m.ProfileView,
          ),
      },

      { path: '', redirectTo: 'jobs', pathMatch: 'full' },
    ],
  },

  { path: '**', redirectTo: '/auth/login' },
];
