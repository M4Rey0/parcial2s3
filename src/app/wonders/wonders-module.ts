import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WondersListComponent } from './wonders-list/wonders-list'; 
import { WondersDetailComponent } from './wonders-detail/wonders-detail'; 

@NgModule({
  declarations: [
    WondersListComponent,
    WondersDetailComponent 
  ],
  imports: [
    CommonModule
  ],
  exports: [
    WondersListComponent
  ]
})
export class WondersModule { }