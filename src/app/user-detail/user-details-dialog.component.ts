import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SharedMaterialModule } from '../shared/shared-material.module';
import { CommonModule } from '@angular/common';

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
  imports: [SharedMaterialModule, CommonModule],
  template: `
    <h2 mat-dialog-title>User Information</h2>
    <mat-dialog-content>
      <div class="dialog-content">
        <div class="info-section">
          <h3>Basic Information</h3>
          <p><strong>Full Name:</strong> {{ data.firstName }} {{ data.lastName }}</p>
          <p><strong>Email:</strong> {{ data.email }}</p>
          <p><strong>Phone:</strong> {{ data.phone || 'N/A' }}</p>
          <p><strong>Status:</strong>
            <mat-chip [color]="data.status === 'Active' ? 'primary' : 'warn'">
              {{ data.status }}
            </mat-chip>
          </p>
        </div>
        <div class="info-section">
          <h3>Account Details</h3>
          <p><strong>User ID:</strong> {{ data.id }}</p>
          <p><strong>Time Zone:</strong> {{ data.timeZone }}</p>
          <p><strong>Alarm Suppression:</strong>
            <mat-chip [color]="data.isPowerEnergyAlarmSuppressed ? 'accent' : 'basic'">
              {{ data.isPowerEnergyAlarmSuppressed ? 'Enabled' : 'Disabled' }}
            </mat-chip>
          </p>
          <p><strong>Last Login:</strong> Just now</p>
        </div>
      </div>
      <div class="info-note">
        <mat-icon>info</mat-icon>
        This is a read-only view of the user's information. To make changes, please use the form below.
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="close()">Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 16px;
    }
    
    .info-section h3 {
      color: #666;
      font-size: 14px;
      margin-bottom: 12px;
      text-transform: uppercase;
    }
    
    .info-section p {
      margin-bottom: 8px;
    }
    
    .info-note {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px;
      background-color: #e3f2fd;
      border-radius: 4px;
      color: #1976d2;
    }
  `]
})
export class UserDetailsDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<UserDetailsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: User
  ) {}

  close(): void {
    this.dialogRef.close();
  }
}