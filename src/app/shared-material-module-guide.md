# SharedMaterialModule Guide

**Location:** `src/app/shared-material.module.ts`  
**Purpose:** Centralized module for all Angular Material components needed for Bootstrap → Material migration  
**Created:** December 16, 2025

---

## Overview

The `SharedMaterialModule` is a convenience module that imports and exports all Angular Material components required to replace Bootstrap and ng-bootstrap components in this project.

### Benefits:
- ✅ **Single import** instead of importing multiple Material modules in each component
- ✅ **Consistent** Material component availability across the app
- ✅ **Easy maintenance** - add new Material modules in one place
- ✅ **Faster development** - all Material components ready to use

---

## Module Contents

### 📋 Complete Module List (26 modules)

#### Layout & Navigation (2 modules)
| Module | Replaces | Usage in Project |
|--------|----------|------------------|
| `MatToolbarModule` | `.navbar` | App navigation bar |
| `MatSidenavModule` | Offcanvas/sidebar | Future navigation drawer |

#### Buttons & Indicators (6 modules)
| Module | Replaces | Usage in Project |
|--------|----------|------------------|
| `MatButtonModule` | `.btn`, `.btn-primary`, etc. | All buttons throughout app |
| `MatIconModule` | Bootstrap Icons (`bi-*`) | All 17 icons used |
| `MatBadgeModule` | `.badge` (for count indicators) | User notifications, counts |
| `MatChipsModule` | `.badge` (for labels/tags) | User roles, status labels |
| `MatProgressSpinnerModule` | Bootstrap spinner | Loading states |
| `MatProgressBarModule` | `.progress` | Progress indicators |

#### Form Controls (10 modules)
| Module | Replaces | Usage in Project |
|--------|----------|------------------|
| `MatFormFieldModule` | `.form-label` + wrapper | All form inputs wrapper |
| `MatInputModule` | `.form-control` (text inputs) | User detail form inputs |
| `MatSelectModule` | `.form-select` | Time zone selector |
| `MatAutocompleteModule` | Typeahead/autocomplete | Search enhancements |
| `MatCheckboxModule` | `.form-check` (checkbox) | Form checkboxes |
| `MatRadioModule` | `.form-check` (radio) | Radio button groups |
| `MatSlideToggleModule` | `.form-switch` | Alarm suppression toggle |
| `MatSliderModule` | Range inputs | Future enhancements |
| `MatDatepickerModule` | Date inputs | Date selection |
| `MatNativeDateModule` | Date formatting | Required for datepicker |

#### Navigation (2 modules)
| Module | Replaces | Usage in Project |
|--------|----------|------------------|
| `MatMenuModule` | `NgbDropdownModule` | Filter dropdown, Actions dropdown |
| `MatTabsModule` | Bootstrap tabs | Future tab interfaces |

#### Layout Components (5 modules)
| Module | Replaces | Usage in Project |
|--------|----------|------------------|
| `MatCardModule` | `.card` | User list table wrapper, User detail form |
| `MatDividerModule` | `.border-top`, `<hr>` | Visual separators |
| `MatExpansionModule` | Collapse/Accordion | Expandable sections |
| `MatListModule` | `.list-group` | List displays |
| `MatStepperModule` | Multi-step forms | Future wizards |

#### Data Table (3 modules)
| Module | Replaces | Usage in Project |
|--------|----------|------------------|
| `MatTableModule` | `.table`, `.table-hover` | User list table |
| `MatSortModule` | Manual sorting | Table column sorting |
| `MatPaginatorModule` | `.pagination` | User list pagination |

#### Popups & Modals (3 modules)
| Module | Replaces | Usage in Project |
|--------|----------|------------------|
| `MatDialogModule` | `NgbModal` | User details modal |
| `MatSnackBarModule` | `.alert`, Toast notifications | Success/error messages |
| `MatTooltipModule` | Bootstrap tooltips | Hover tooltips |

#### Other (2 modules)
| Module | Replaces | Usage in Project |
|--------|----------|------------------|
| `MatButtonToggleModule` | Button groups | Toggle options |
| `MatRippleModule` | Click effects | Material ripple effect |

---

## Usage

### Method 1: Import in Standalone Components (Recommended for Angular 18)

Since your project uses standalone components, import the module directly:

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedMaterialModule } from './shared-material.module';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule, SharedMaterialModule],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Example</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <button mat-raised-button color="primary">
          <mat-icon>check</mat-icon>
          Click Me
        </button>
      </mat-card-content>
    </mat-card>
  `
})
export class ExampleComponent { }
```

### Method 2: Import Specific Modules (For Tree-Shaking)

If you want smaller bundle sizes, import only what you need:

```typescript
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  // ...
})
```

---

## Migration Mapping by File

### app.component.html
**Bootstrap Components Used:**
- Navbar → `MatToolbarModule`
- Breadcrumb → Custom with `MatButtonModule` + `MatIconModule`
- Icons → `MatIconModule`

**Material Modules Needed:**
```typescript
imports: [
  SharedMaterialModule,
  // Or specifically:
  // MatToolbarModule, MatButtonModule, MatIconModule
]
```

---

### user-list.component.ts/html
**Bootstrap Components Used:**
- NgbDropdownModule → `MatMenuModule`
- Table → `MatTableModule` + `MatSortModule` + `MatPaginatorModule`
- Card → `MatCardModule`
- Buttons → `MatButtonModule`
- Badges → `MatChipsModule`
- Form control (search) → `MatFormFieldModule` + `MatInputModule`
- Icons → `MatIconModule`

**Material Modules Needed:**
```typescript
imports: [
  SharedMaterialModule,
  // Or specifically:
  // MatMenuModule, MatTableModule, MatSortModule, MatPaginatorModule,
  // MatCardModule, MatButtonModule, MatChipsModule,
  // MatFormFieldModule, MatInputModule, MatIconModule
]
```

**Current Import:**
```typescript
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'; // REPLACE
```

**New Import:**
```typescript
import { SharedMaterialModule } from '../shared-material.module';
```

---

### user-detail.component.ts/html
**Bootstrap Components Used:**
- NgbModal → `MatDialogModule`
- Card → `MatCardModule`
- Form controls → `MatFormFieldModule` + `MatInputModule`
- Select → `MatSelectModule`
- Switch → `MatSlideToggleModule`
- Buttons → `MatButtonModule`
- Badges → `MatChipsModule`
- Alert → `MatSnackBarModule` or `MatCardModule`
- Icons → `MatIconModule`

**Material Modules Needed:**
```typescript
imports: [
  SharedMaterialModule,
  // Or specifically:
  // MatDialogModule, MatCardModule, MatFormFieldModule, MatInputModule,
  // MatSelectModule, MatSlideToggleModule, MatButtonModule,
  // MatChipsModule, MatSnackBarModule, MatIconModule
]
```

**Current Import:**
```typescript
import { NgbModal } from '@ng-bootstrap/ng-bootstrap'; // REPLACE
```

**New Import:**
```typescript
import { SharedMaterialModule } from '../shared-material.module';
```

---

## Quick Start Examples

### Example 1: Replace Bootstrap Button

**Before (Bootstrap):**
```html
<button class="btn btn-primary">
  <i class="bi bi-check-lg"></i> Save
</button>
```

**After (Material):**
```html
<button mat-raised-button color="primary">
  <mat-icon>check</mat-icon> Save
</button>
```

### Example 2: Replace Bootstrap Card

**Before (Bootstrap):**
```html
<div class="card shadow-sm">
  <div class="card-body">
    <h4 class="card-title">Title</h4>
    <p>Content</p>
  </div>
</div>
```

**After (Material):**
```html
<mat-card>
  <mat-card-header>
    <mat-card-title>Title</mat-card-title>
  </mat-card-header>
  <mat-card-content>
    <p>Content</p>
  </mat-card-content>
</mat-card>
```

### Example 3: Replace Bootstrap Form

**Before (Bootstrap):**
```html
<label class="form-label" for="email">Email</label>
<input type="email" class="form-control" id="email" [(ngModel)]="email">
```

**After (Material):**
```html
<mat-form-field appearance="outline">
  <mat-label>Email</mat-label>
  <input matInput type="email" [(ngModel)]="email">
</mat-form-field>
```

### Example 4: Replace ng-bootstrap Dropdown

**Before (ng-bootstrap):**
```html
<div ngbDropdown>
  <button ngbDropdownToggle>Actions</button>
  <div ngbDropdownMenu>
    <button ngbDropdownItem>Edit</button>
    <button ngbDropdownItem>Delete</button>
  </div>
</div>
```

**After (Material):**
```html
<button mat-button [matMenuTriggerFor]="menu">Actions</button>
<mat-menu #menu="matMenu">
  <button mat-menu-item>Edit</button>
  <button mat-menu-item>Delete</button>
</mat-menu>
```

---

## Bundle Size Considerations

### Full Module Approach
**Pros:**
- ✅ Faster development
- ✅ All components always available
- ✅ Single import line

**Cons:**
- ❌ Larger initial bundle size
- ❌ Imports unused components

**Estimated bundle impact:** +500KB (minified, gzipped: ~150KB)

### Selective Import Approach
**Pros:**
- ✅ Smaller bundle size
- ✅ Better tree-shaking

**Cons:**
- ❌ More import statements
- ❌ Need to track which modules each component needs

**Recommendation:** Use `SharedMaterialModule` during development and migration. Once migration is complete, consider splitting into feature-specific modules.

---

## Migration Strategy

### Phase 1: Setup ✅ (Complete)
- [x] Install Angular Material
- [x] Create SharedMaterialModule
- [x] Module is ready to use

### Phase 2: Component-by-Component Migration
1. **Start with user-list.component**
   - Import SharedMaterialModule
   - Replace dropdown first (low complexity)
   - Then tackle table (high complexity)

2. **Then user-detail.component**
   - Import SharedMaterialModule
   - Replace form fields (medium complexity)
   - Replace modal (high complexity)

3. **Finally app.component**
   - Import SharedMaterialModule
   - Replace navbar (medium complexity)

---

## Testing the Module

Create a test component to verify all modules are working:

```typescript
import { Component } from '@angular/core';
import { SharedMaterialModule } from './shared-material.module';

@Component({
  selector: 'app-material-test',
  standalone: true,
  imports: [SharedMaterialModule],
  template: `
    <div style="padding: 20px;">
      <h2>Material Components Test</h2>
      
      <!-- Button Test -->
      <button mat-raised-button color="primary">Primary Button</button>
      
      <!-- Icon Test -->
      <mat-icon>home</mat-icon>
      
      <!-- Card Test -->
      <mat-card style="margin-top: 20px;">
        <mat-card-title>Test Card</mat-card-title>
        <mat-card-content>All modules loaded!</mat-card-content>
      </mat-card>
      
      <!-- Form Test -->
      <mat-form-field appearance="outline" style="display: block; margin-top: 20px;">
        <mat-label>Test Input</mat-label>
        <input matInput placeholder="Enter text">
      </mat-form-field>
    </div>
  `
})
export class MaterialTestComponent { }
```

---

## Troubleshooting

### Error: "Can't bind to 'formControl' since it isn't a known property"
**Solution:** Make sure to import `FormsModule` or `ReactiveFormsModule` alongside SharedMaterialModule

### Error: "No provider for DateAdapter"
**Solution:** `MatNativeDateModule` is included in SharedMaterialModule. Make sure the module is properly imported.

### Theme not applied
**Solution:** Verify `angular.json` has the Material theme CSS file in the styles array:
```json
"styles": [
  "@angular/material/prebuilt-themes/azure-blue.css",
  "src/styles.scss"
]
```

### Icons not showing
**Solution:** Check that Material Icons font is loaded in `index.html`:
```html
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
```

---

## Next Steps

1. ✅ SharedMaterialModule created and documented
2. 📝 Review the `bootstrap-to-material-mapping.md` for detailed migration examples
3. 🚀 Start migrating components one by one
4. 🧪 Test each component after migration
5. 🗑️ Remove Bootstrap/ng-bootstrap once migration is complete

---

## Additional Resources

- [Angular Material Documentation](https://material.angular.io/)
- [Component API Reference](https://material.angular.io/components/categories)
- [Material Design Guidelines](https://m3.material.io/)
- Project-specific mapping: `bootstrap-to-material-mapping.md`
- Component inventory: `bootstrap-components-inventory.md`

---

## Notes

- Module is compatible with Angular 18 standalone components
- All 26 Material modules included cover 100% of Bootstrap components used in this project
- Module can be imported directly or cherry-picked for specific components
- Consider creating feature-specific material modules after migration for better bundle optimization
