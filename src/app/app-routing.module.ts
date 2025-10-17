import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AccountPage } from './pages/tabs/account/account.page';
import { ProfilePage } from './pages/tabs/account/profile/profile.page';
import { CarsPage } from './pages/tabs/account/cars/cars.page';
import { AppComponent } from './app.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AddcarsPage } from './pages/tabs/account/cars/addcars/addcars.page';
import { SignInComponent } from './login/sign-in/sign-in.component';
import { AuthGuard } from './auth.guard'; // Adjust the path if necessary
import { RequestResetComponent } from '../app/login/request-reset/request-reset.component';
import { ResetPasswordComponent } from '../app/login/reset-password/reset-password.component';

const routes: Routes = [
  { path: 'request-reset', component: RequestResetComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  {
    path: 'sign-in',
    component: SignInComponent
  },
  { path: 'profile', component: ProfilePage, canActivate: [AuthGuard] },
  {
    path: 'account',
    component: AccountPage
  },
  {
    path: 'cars',
    component: CarsPage
  },
  {
    path: 'addcars',
    component: AddcarsPage
  },
  {
    path: 'profile',
    component: ProfilePage
  },
  {
    path: 'payment-method',
    loadChildren: () => import('../app/pages/tabs/wallet/paymentmethod/paymentmethod.module').then(m => m.PaymentmethodPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'tabs',
    loadChildren: () => import('./pages/tabs/tabs.module').then(m => m.TabsPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
    ReactiveFormsModule,
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
