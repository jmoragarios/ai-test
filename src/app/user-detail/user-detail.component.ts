import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgClass, NgIf } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { SharedMaterialModule } from '../shared-material.module';
import { UserInfoDialogComponent } from './user-info-dialog/user-info-dialog.component';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  timeZone: string;
  isPowerEnergyAlarmSuppressed: boolean;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NgClass, NgIf, SharedMaterialModule],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.scss'
})
export class UserDetailComponent implements OnInit {
  userId: string | null = null;
  user: User = {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '(123) 456-7890',
    timeZone: 'Central Time (US & Canada)',
    isPowerEnergyAlarmSuppressed: true,
    status: 'Active'
  };

  timeZones = [
    'Eastern Time (US & Canada)',
    'Central Time (US & Canada)',
    'Mountain Time (US & Canada)',
    'Pacific Time (US & Canada)'
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog
  ) {}

  openUserDetailsModal(): void {
    const dialogRef = this.dialog.open(UserInfoDialogComponent, {
      width: '800px',
      data: this.user
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed');
    });
  }

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id');
    // In a real app, you would fetch user data here using the ID
  }

  saveChanges(): void {
    // In a real app, you would save the changes to a service
    console.log('Saving user:', this.user);
    this.router.navigate(['/users']);
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}
