import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule} from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AddcarsPageRoutingModule } from './addcars-routing.module';

import { AddcarsPage } from './addcars.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    AddcarsPageRoutingModule
  ],
  declarations: [AddcarsPage]
})
export class AddcarsPageModule {}
