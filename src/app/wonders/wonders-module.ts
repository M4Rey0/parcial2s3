import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WondersListComponent } from './wonders-list/wonders-list.component';

@NgModule({
  declarations: [
    WondersListComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    WondersListComponent
  ]
})
export class WondersModule { }