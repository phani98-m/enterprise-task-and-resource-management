import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { User } from '../../../core/models/user.model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormField } from '@angular/material/select';



@Component({
  selector: 'app-user-list',standalone: true, 
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatFormField, MatCardModule ], templateUrl: './user-list.html',styleUrl: './user-list.css'
})
export class UserList implements OnInit {

  displayedColumns: string[] = [
    'id',
    'name',
    'email',
    'role',
    'department',
    'status'
  ];

  dataSource = new MatTableDataSource<User>();

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  users: User[] = [
    {
      id: 1,
      name: 'John',
      email: 'john@test.com',
      role: 'Admin',
      department: 'IT',
      status: 'Active'
    },
    {
      id: 2,
      name: 'David',
      email: 'david@test.com',
      role: 'Manager',
      department: 'Finance',
      status: 'Active'
    }
  ];

  ngOnInit(): void {
    this.dataSource.data = this.users;
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event): void {

    const filterValue =
      (event.target as HTMLInputElement).value;

    this.dataSource.filter =
      filterValue.trim().toLowerCase();
  }
}