import { NgFor, NgIf } from '@angular/common';
import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SharedMaterialModule } from '../shared-material.module';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterModule, NgFor, NgIf, SharedMaterialModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements AfterViewInit {
  filterLabel = 'All Active Users';
  displayedColumns: string[] = ['name', 'username', 'role', 'actions'];
  dataSource: MatTableDataSource<User>;
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  
  users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      username: 'johndoe',
      email: 'john.doe@company.com',
      role: 'Administrator',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Jane Smith',
      username: 'janesmith',
      email: 'jane.smith@company.com',
      role: 'Manager',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Robert Johnson',
      username: 'rjohnson',
      email: 'robert.johnson@company.com',
      role: 'Developer',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Emily Davis',
      username: 'edavis',
      email: 'emily.davis@company.com',
      role: 'Designer',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Michael Wilson',
      username: 'mwilson',
      email: 'michael.wilson@company.com',
      role: 'QA Engineer',
      status: 'Active'
    },
    {
      id: 6,
      name: 'Sarah Brown',
      username: 'sbrown',
      email: 'sarah.brown@company.com',
      role: 'Product Manager',
      status: 'Active'
    },
    {
      id: 7,
      name: 'David Miller',
      username: 'dmiller',
      email: 'david.miller@company.com',
      role: 'Developer',
      status: 'Inactive'
    },
    {
      id: 8,
      name: 'Lisa Garcia',
      username: 'lgarcia',
      email: 'lisa.garcia@company.com',
      role: 'UX Designer',
      status: 'Active'
    },
    {
      id: 9,
      name: 'James Wilson',
      username: 'jwilson',
      email: 'james.wilson@company.com',
      role: 'DevOps',
      status: 'Active'
    },
    {
      id: 10,
      name: 'Jennifer Lee',
      username: 'jlee',
      email: 'jennifer.lee@company.com',
      role: 'Scrum Master',
      status: 'Active'
    }
  ];

  constructor(private router: Router) {
    this.dataSource = new MatTableDataSource(this.users);
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  viewUserDetails(userId: number): void {
    this.router.navigate(['/users', userId]);
  }

  editUser(userId: number): void {
    this.router.navigate(['/users', userId]);
  }

  assignRoles(userId: number): void {
    // TODO: Implement role assignment
    console.log('Assign roles for user:', userId);
  }

  deactivateUser(userId: number): void {
    // TODO: Implement deactivation with confirmation
    console.log('Deactivate user:', userId);
  }

  deleteUser(userId: number): void {
    // TODO: Implement deletion with confirmation
    console.log('Delete user:', userId);
  }

  filterUsers(filter: 'active' | 'inactive' | 'all'): void {
    switch(filter) {
      case 'active':
        this.filterLabel = 'Active Users';
        // TODO: Implement actual filtering logic
        console.log('Filtering active users');
        break;
      case 'inactive':
        this.filterLabel = 'Inactive Users';
        // TODO: Implement actual filtering logic
        console.log('Filtering inactive users');
        break;
      case 'all':
        this.filterLabel = 'All Users';
        // TODO: Implement actual filtering logic
        console.log('Showing all users');
        break;
    }
  }
}
