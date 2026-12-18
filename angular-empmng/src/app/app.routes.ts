
import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard'; 
import { EmployeeList } from './pages/employee-list/employee-list'; 
import { Unauthorized } from './pages/unauthorized/unauthorized'; 

import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard'; 
import { EmployeeDashboard } from './pages/employee-dashboard/employee-dashboard';

export const routes: Routes = [

  {path: '',redirectTo: 'login',pathMatch: 'full'},
  { path: 'login',component: Login},
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Admin' }
  },
  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Admin' }
  },
  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Employee' }
  },
  {path: 'unauthorized',component: Unauthorized},
  { path: '**', redirectTo: 'login' }

];
