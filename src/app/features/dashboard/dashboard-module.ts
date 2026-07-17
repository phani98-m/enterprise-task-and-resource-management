import { Component, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { ProjectStatusChart } from './project-status-chart/project-status-chart';

// @NgModule({
//   declarations: [
// ]
// ,
//   imports: [CommonModule, DashboardRoutingModule, MatCardModule, NgApexchartsModule],
// })
// @NgModule(
//   {declarations: [Dashboard,ProjectStatusChart],
//   imports: [CommonModule,DashboardRoutingModule,MatCardModule,NgApexchartsModule]})
@NgModule({imports: [CommonModule,DashboardRoutingModule,Dashboard,ProjectStatusChart]})
export class DashboardModule {}