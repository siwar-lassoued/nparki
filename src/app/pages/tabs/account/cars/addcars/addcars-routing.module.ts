import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AddcarsPage } from './addcars.page';

const routes: Routes = [
  {
    path: '',
    component: AddcarsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AddcarsPageRoutingModule {}
