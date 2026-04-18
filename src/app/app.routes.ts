import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Users } from './components/users/users';
import { Roles } from './components/roles/roles';
import { Permissions } from './components/permissions/permissions';
import { Historique } from './components/historique/historique';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
    { path: 'users', component: Users, canActivate: [authGuard] },
    { path: 'roles', component: Roles, canActivate: [authGuard] },
    { path: 'permissions', component: Permissions, canActivate: [authGuard] },
    { path: 'historique', component: Historique, canActivate: [authGuard] },
    { path: '**', redirectTo: 'login' }
];