import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DefaultLayoutComponent } from './containers';
import { Page404Component } from './views/pages/page404/page404.component';
import { Page500Component } from './views/pages/page500/page500.component';
import { LoginComponent } from './views/pages/login/login.component';
import { RegisterComponent } from './views/pages/register/register.component';
import { SubHomeModule } from './views/sub-home/sub-home.module';
const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '',
    component: DefaultLayoutComponent,
    data: {
      title: 'Home'
    },
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./views/dashboard/dashboard.module').then((m) => m.DashboardModule)
      },
      {
        path: 'theme',
        loadChildren: () =>
          import('./views/theme/theme.module').then((m) => m.ThemeModule)
      },
      {
        path: 'base',
        loadChildren: () =>
          import('./views/base/base.module').then((m) => m.BaseModule)
      },
      {
        path: 'buttons',
        loadChildren: () =>
          import('./views/buttons/buttons.module').then((m) => m.ButtonsModule)
      },
      {
        path: 'forms',
        loadChildren: () =>
          import('./views/forms/forms.module').then((m) => m.CoreUIFormsModule)
      },
      {
        path: 'charts',
        loadChildren: () =>
          import('./views/charts/charts.module').then((m) => m.ChartsModule)
      },
      {
        path: 'icons',
        loadChildren: () =>
          import('./views/icons/icons.module').then((m) => m.IconsModule)
      },
      {
        path: 'notifications',
        loadChildren: () =>
          import('./views/notifications/notifications.module').then((m) => m.NotificationsModule)
      },
      {
        path: 'widgets',
        loadChildren: () =>
          import('./views/widgets/widgets.module').then((m) => m.WidgetsModule)
      },
      {
        path: 'pages',
        loadChildren: () =>
          import('./views/pages/pages.module').then((m) => m.PagesModule)
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./views/user/user.module').then((m) => m.UserModule)
      },
      {
        path: 'studentClass',
        loadChildren: () =>
          import('./views/classes/classes.module').then((m) => m.ClassesModule)
      },
      {
        path: 'students',
        loadChildren: () =>
          import('./views/students/students.module').then((m) => m.StudentsModule)
      },
      {
        path: 'branches',
        loadChildren: () =>
          import('./views/branches/branches.module').then((m) => m.BranchesModule)
      },
      {
        path: 'userAttendance',
        loadChildren: () =>
          import('./views/users-attendance/users-attendance.module').then((m) => m.UsersAttendanceModule)
      },
      {
        path: 'Expenses',
        loadChildren: () =>
          import('./views/expenses/expenses.module').then((m) => m.ExpensesModule)
      },
      {
        path: 'subHome',
        loadChildren: () =>
          import('./views/sub-home/sub-home.module').then((m) => m.SubHomeModule)
      },
      {
        path: 'Head',
        loadChildren: () =>
          import('./views/head/head.module').then((m) => m.HeadModule)
      },
      {
        path: 'mainHead',
        loadChildren: () =>
          import('./views/monthly-head/monthly-head.module').then((m) => m.MonthlyHeadModule)
      },
      {
        path: 'Subscriptions',
        loadChildren: () =>
          import('./views/monthly-subscription/monthly-subscription.module').then((m) => m.MonthlySubscriptionModule)
      },
      {
        path: 'logs',
        loadChildren: () =>
          import('./views/logs/logs-routing.module').then((m) => m.LogsRoutingModule)
      },
      // {
      //   path: 'settings',
      //   loadChildren: () =>
      //     import('./views/settings/settings-routing.module').then((m) => m.SettingsRoutingModule)
      // },
      {
        path: 'media',
        loadChildren: () =>
          import('./views/media/media.module').then((m) => m.MediaModule)
      },
    ]
  },
  {
    path: '404',
    component: Page404Component,
    data: {
      title: 'Page 404'
    }
  },
  {
    path: '500',
    component: Page500Component,
    data: {
      title: 'Page 500'
    }
  },
  {
    path: 'login',
    component: LoginComponent,
    data: {
      title: 'Login Page'
    }
  },
  {
    path: 'register',
    component: RegisterComponent,
    data: {
      title: 'Register Page'
    }
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [
  
  RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'top',
      anchorScrolling: 'enabled',
      initialNavigation: 'enabledBlocking'
      // relativeLinkResolution: 'legacy'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
