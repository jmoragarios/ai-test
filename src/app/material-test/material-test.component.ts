import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SharedMaterialModule } from '../shared-material.module';

/**
 * MaterialTestComponent
 * 
 * Test component to verify SharedMaterialModule is working correctly.
 * This component tests various Material components that will be used
 * during the Bootstrap → Material migration.
 * 
 * To test: Add this route to app.routes.ts:
 * { path: 'material-test', component: MaterialTestComponent }
 * 
 * Then navigate to: http://localhost:4200/material-test
 */
@Component({
  selector: 'app-material-test',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, SharedMaterialModule],
  templateUrl: './material-test.component.html',
  styleUrls: ['./material-test.component.scss']
})
export class MaterialTestComponent {
  testValue = '';
  selectedOption = 'option1';
  isChecked = false;
  isToggled = true;

  options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' }
  ];

  showSnackbar() {
    // This will be implemented when we add MatSnackBar service
    console.log('Snackbar test - service injection needed');
  }

  openMenu() {
    console.log('Menu triggered');
  }
}
