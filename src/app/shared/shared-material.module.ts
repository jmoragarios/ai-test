import { NgModule } from '@angular/core';

// Material Components
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';

/**
 * SharedMaterialModule
 * 
 * This module consolidates all Angular Material modules needed for the migration
 * from ng-bootstrap and Bootstrap to Angular Material.
 * 
 * Components included based on current project usage:
 * - Buttons: Replace Bootstrap buttons (btn, btn-primary, btn-outline, etc.)
 * - Icons: Replace Bootstrap Icons (bi bi-*)
 * - Menu: Replace ngbDropdown components
 * - Dialog: Replace NgbModal service
 * - Card: Replace Bootstrap cards (.card, .card-body, etc.)
 * - Table: Replace Bootstrap tables (.table, .table-hover, etc.)
 * - Paginator: Replace Bootstrap pagination (.pagination)
 * - Sort: For table sorting functionality
 * - Form Field: Replace Bootstrap form controls (.form-control, .form-label)
 * - Input: Replace text inputs
 * - Select: Replace Bootstrap select (.form-select)
 * - Checkbox: Replace Bootstrap checkboxes
 * - Slide Toggle: Replace Bootstrap form switches (.form-switch)
 * - Chips: Replace Bootstrap badges (.badge)
 * - Badge: Alternative for badge overlays
 * - Snack Bar: Replace Bootstrap alerts (.alert)
 * - Tooltip: For enhanced tooltips
 * - Divider: For visual separation
 */
@NgModule({
  exports: [
    // Buttons & Icons
    MatButtonModule,
    MatIconModule,
    
    // Navigation
    MatMenuModule,
    
    // Overlays
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    
    // Layout
    MatCardModule,
    MatDividerModule,
    
    // Data Table
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    
    // Form Controls
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatSlideToggleModule,
    
    // Data Display
    MatChipsModule,
    MatBadgeModule
  ]
})
export class SharedMaterialModule { }
