import { Component } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';

// @Component({
//   selector: 'app-project-status-chart',
//   imports: [],
//   templateUrl: './project-status-chart.html',
//   styleUrl: './project-status-chart.css',
// })
@Component({selector: 'app-project-status-chart',standalone: true,imports: [NgApexchartsModule],templateUrl: './project-status-chart.html',styleUrl: './project-status-chart.css'})
export class ProjectStatusChart {

   chartOptions: any = {series: [50, 30, 15, 5], chart: {type: 'pie', height: 40016    },labels: ['Completed','In Progress','Blocked','Pending'] };
}
