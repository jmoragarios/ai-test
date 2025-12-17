import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { SharedMaterialModule } from '../../shared-material.module';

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
  selector: 'app-user-info-dialog',
  standalone: true,
  imports: [CommonModule, SharedMaterialModule, MatDialogModule],
  templateUrl: './user-info-dialog.component.html',
  styleUrls: ['./user-info-dialog.component.scss']
})
export class UserInfoDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<UserInfoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public user: User
  ) {}

  onClose(): void {
    this.dialogRef.close();
  }
}
