import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./componets/layout/layout').then((m) => m.Layout),
    children: [
      {
        path: '',
        redirectTo: 'user-list',
        pathMatch: 'full',
      },

      {
        path: 'user-list',
        loadComponent: () =>
          import('./componets/user-list/user-list').then((m) => m.UserList),
      },
      {
        path: 'add-user',
        loadComponent: () =>
          import('./componets/add-user/add-user').then((m) => m.AddUser),
      },
      {
        path: 'add-user/:id',
        loadComponent: () =>
          import('./componets/add-user/add-user').then((m) => m.AddUser),
      },
      {
        path: 'user-profile/:id',
        loadComponent: () =>
          import('./componets/user-profile/user-profile').then(
            (m) => m.UserProfile,
          ),
      },

      {
        path: 'stepper-form',
        loadComponent: () =>
          import('./stepper-form/stepper-form/stepper-form').then(
            (m) => m.StepperForm,
          ),
      },
      {
        path: 'stepper-form/:id',
        loadComponent: () =>
          import('./stepper-form/stepper-form/stepper-form').then(
            (m) => m.StepperForm,
          ),
      },
      {
        path: 'form-data',
        loadComponent: () =>
          import('./stepper-form/form-data/form-data').then((m) => m.FormData),
      },
    ],
  },
];
