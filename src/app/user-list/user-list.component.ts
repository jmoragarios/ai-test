import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SharedMaterialModule } from '../shared/shared-material.module';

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
  imports: [RouterModule, NgFor, SharedMaterialModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent {
  displayedColumns: string[] = ['name', 'userId', 'access', 'actions'];
  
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

  constructor(private router: Router) {}

  viewUserDetails(userId: number): void {
    this.router.navigate(['/users', userId]);
  }
}
