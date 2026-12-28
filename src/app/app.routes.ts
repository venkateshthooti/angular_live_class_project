import { Routes } from '@angular/router';
import { AdminPage } from './components/admin-page/admin-page';
import { DataBindings } from './components/data-bindings/data-bindings';
import { DataTypes } from './components/data-types/data-types';
import { UserPage } from './components/user-page/user-page';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { StucturalDirectives } from './components/stuctural-directives/stuctural-directives';
import { StructuralDirectiveNgFor } from './components/structural-directive-ng-for/structural-directive-ng-for';
import { NgClassNgStyleAttributeDirectives } from './components/ng-class-ng-style-attribute-directives/ng-class-ng-style-attribute-directives';
import { SignalBasic } from './components/signal-basic/signal-basic';
import { GetApi } from './components/get-api/get-api';
import { PostApi } from './components/post-api/post-api';
import { VehicleMaster } from './components/vehicle-master/vehicle-master';
import { ReactiveBasic } from './components/reactive-basic/reactive-basic';
import { SignalFormBasic } from './components/signal-form-basic/signal-form-basic';
import { Pipes } from './components/pipes/pipes';
import { LifeCycleHooks } from './components/life-cycle-hooks/life-cycle-hooks';
import { ViewChildComponent } from './components/view-child/view-child';
import { Booking } from './components/booking/booking';
import { Login } from './components/login/login';
import { Layout } from './components/layout/layout';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'layout',
    component: Layout,
    canActivate:[authGuard],
    children: [
      {
        path: 'dashboard',
        component: AdminPage,
      },
      {
        path: 'data-bindings',
        component: DataBindings,
        //  canActivate:[authGuard],
      },

      {
        path: 'user-page',
        component: UserPage,
        //  canActivate:[authGuard],
      },
      {
        path: 'data-types',
        component: DataTypes,
      },
      {
        path: 'structural_directives_ngIf',
        component: StucturalDirectives,
      },
      {
        path: 'structural_directives_ngFor',
        component: StructuralDirectiveNgFor,
      },
      {
        path: 'ngClass_ngstyle',
        component: NgClassNgStyleAttributeDirectives,
      },
      {
        path: 'signal-basic',
        component: SignalBasic,
      },
      {
        path: 'GET-api',
        component: GetApi,
      },
      {
        path: 'post-api',
        component: PostApi,
      },
      {
        path: 'vehicle',
        component: VehicleMaster,
      },
      {
        path: 'reactive-basic',
        component: ReactiveBasic,
      },
      {
        path: 'signalForm-basic',
        component: SignalFormBasic,
      },
      {
        path: 'pipes',
        component: Pipes,
      },
      {
        path: 'life-cycle-hooks',
        component: LifeCycleHooks,
      },
      {
        path: 'booking',
        component: Booking,
      },
    ],
  },

  {
    path: '**',
    component: PageNotFound,
  },
];
