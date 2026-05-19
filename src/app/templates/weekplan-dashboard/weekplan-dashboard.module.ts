import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeekplanDashboardComponent } from './weekplan-dashboard.component';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { FormsModule } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { MyDatePickerModule } from 'mydatepicker';

const routes: Routes = [
  { path: '',component: WeekplanDashboardComponent},
]

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    BsDatepickerModule,
    InfiniteScrollModule,
    MyDatePickerModule,
    SharedModule
  ],
  declarations: [WeekplanDashboardComponent]
})
export class WeekplanDashboardModule { }
