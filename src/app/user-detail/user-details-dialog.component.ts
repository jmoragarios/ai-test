import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { SharedMaterialModule } from '../shared/shared-material.module';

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
  selector: 'app-user-details-dialog',
  standalone: true,
  imports: [CommonModule, SharedMaterialModule],
  template: `
    <h2 mat-dialog-title>User Information</h2>
    <mat-dialog-content>
      <div class="row mb-3">
        <div class="col-md-6">
          <h6 class="text-muted">Basic Information</h6>
          <p><strong>Full Name:</strong> {{ data.user.firstName }} {{ data.user.lastName }}</p>
          <p><strong>Email:</strong> {{ data.user.email }}</p>
          <p><strong>Phone:</strong> {{ data.user.phone || 'N/A' }}</p>
          <p><strong>Status:</strong>
            <mat-chip [color]="data.user.status === 'Active' ? 'primary' : 'warn'" selected>
              {{ data.user.status }}
            </mat-chip>
          </p>
        </div>
        <div class="col-md-6">
          <h6 class="text-muted">Account Details</h6>
          <p><strong>User ID:</strong> {{ data.user.id }}</p>
          <p><strong>Time Zone:</strong> {{ data.user.timeZone }}</p>
          <p><strong>Alarm Suppression:</strong>
            <mat-chip [color]="data.user.isPowerEnergyAlarmSuppressed ? 'accent' : 'basic'" selected>
              {{ data.user.isPowerEnergyAlarmSuppressed ? 'Enabled' : 'Disabled' }}
            </mat-chip>
          </p>
          <p><strong>Last Login:</strong> Just now</p>
        </div>
      </div>
      <div class="alert alert-info">
        <mat-icon>info</mat-icon>
        This is a read-only view of the user's information. To make changes, please use the form below.
      </div>
    </mat-dialog-content>
    <mat-dialog-actions>
      <button mat-button (click)="close()">Close</button>
    </mat-dialog-actions>
  `
})
export class UserDetailsDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<UserDetailsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { user: User }
  ) {}

  close(): void {
    this.dialogRef.close();
  }
}