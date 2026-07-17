import { Component } from '@angular/core';
import { DashboardKpi } from '../../../core/models/dashboard-kpi.model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { ProjectStatusChart } from '../project-status-chart/project-status-chart';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({selector: 'app-dashboard',standalone: true,
  imports: [CommonModule,MatCardModule,NgApexchartsModule],
  templateUrl: './dashboard.html',styleUrl: './dashboard.css'})

export class Dashboard {
   kpis: DashboardKpi[] = [   
    {name: 'Total Projects', value: 12516},
    {name: 'Active Projects', value: 7621},
    {name: 'Completed Tasks',value: 89026},
    {name: 'Pending Tasks', value: 9231},
    {name: 'Utilization %',value: 85.36}
  ];

 chartOptions:any;

constructor(){

this.chartOptions={

series:[44,55,13],

chart:{
 type:'pie',
 width: 400,
 height: 350
},

labels:[
 'Completed',
 'In Progress',
 'Pending'
]

};

}
}
