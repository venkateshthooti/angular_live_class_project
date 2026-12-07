import { Routes } from '@angular/router';
import { AdminPage } from './components/admin-page/admin-page';
import { DataBindings } from './components/data-bindings/data-bindings';
import { DataTypes } from './components/data-types/data-types';
import { UserPage } from './components/user-page/user-page';
import { PageNotFound } from './components/page-not-found/page-not-found';

export const routes: Routes = [
    {
        path:"",
        redirectTo:"admin-page",
        pathMatch:'full'
    },
    {
        path: "admin-page",
        component: AdminPage
    },
    {
        path: "data-bindings",
        component: DataBindings
    },

    {
        path: "user-page",
        component: UserPage
    },
    {
        path: "data-types",
        component: DataTypes
    },
    {
        path:"**",
        component:PageNotFound
    }
];
