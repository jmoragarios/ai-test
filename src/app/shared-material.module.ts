/**
 * SharedMaterialModule
 * 
 * This module imports and exports all Angular Material components needed
 * for migrating from Bootstrap/ng-bootstrap to Angular Material.
 * 
 * Based on the component inventory, this includes replacements for:
 * - NgbDropdownModule → MatMenuModule
 * - NgbModal → MatDialogModule
 * - Bootstrap tables → MatTableModule + MatPaginatorModule + MatSortModule
 * - Bootstrap forms → MatFormFieldModule + MatInputModule + MatSelectModule
 * - Bootstrap buttons → MatButtonModule
 * - Bootstrap cards → MatCardModule
 * - Bootstrap badges → MatChipsModule
 * - Bootstrap navbar → MatToolbarModule
 * - Bootstrap icons → MatIconModule
 * - Bootstrap alerts → MatSnackBarModule
 * 
 * Usage: Import this module in any component that needs Material components
 */

import { NgModule } from '@angular/core';

// Layout & Navigation
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';

// Buttons & Indicators
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';

// Form Controls
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

// Navigation
import { MatMenuModule } from '@angular/material/menu';
import { MatTabsModule } from '@angular/material/tabs';

// Layout
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
import { MatStepperModule } from '@angular/material/stepper';

// Data Table
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';

// Popups & Modals
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';

// Other
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatRippleModule } from '@angular/material/core';

const MATERIAL_MODULES = [
  // Layout & Navigation
  MatToolbarModule,
  MatSidenavModule,
  
  // Buttons & Indicators
  MatButtonModule,
  MatIconModule,
  MatBadgeModule,
  MatChipsModule,
  MatProgressSpinnerModule,
  MatProgressBarModule,
  
  // Form Controls
  MatFormFieldModule,
  MatInputModule,
  MatSelectModule,
  MatAutocompleteModule,
  MatCheckboxModule,
  MatRadioModule,
  MatSlideToggleModule,
  MatSliderModule,
  MatDatepickerModule,
  MatNativeDateModule,
  
  // Navigation
  MatMenuModule,
  MatTabsModule,
  
  // Layout
  MatCardModule,
  MatDividerModule,
  MatExpansionModule,
  MatListModule,
  MatStepperModule,
  
  // Data Table
  MatTableModule,
  MatSortModule,
  MatPaginatorModule,
  
  // Popups & Modals
  MatDialogModule,
  MatSnackBarModule,
  MatTooltipModule,
  
  // Other
  MatButtonToggleModule,
  MatRippleModule,
];

@NgModule({
  imports: [MATERIAL_MODULES],
  exports: [MATERIAL_MODULES]
})
export class SharedMaterialModule { }
