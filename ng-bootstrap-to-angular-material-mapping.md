# ng-bootstrap to Angular Material Migration Mapping

## Overview
This document provides a comprehensive mapping from ng-bootstrap components used in the project to their Angular Material equivalents, based on the component inventory analysis.

## Component Mapping Table

| ng-bootstrap Component | Angular Material Equivalent | Module Required | Migration Notes |
|------------------------|----------------------------|-----------------|-----------------|
| `NgbDropdown` | `MatMenu` | `MatMenuModule` | Different API - uses trigger and menu directives |
| `NgbDropdownToggle` | `matMenuTriggerFor` | `MatMenuModule` | Directive instead of component |
| `NgbDropdownMenu` | `mat-menu` | `MatMenuModule` | Component wrapper for menu items |
| `NgbDropdownItem` | `mat-menu-item` | `MatMenuModule` | Direct replacement |
| `NgbModal` (service) | `MatDialog` (service) | `MatDialogModule` | Similar service-based approach |
| Modal Template | `MatDialogRef` + Component | `MatDialogModule` | Requires separate component instead of template |

## Detailed Migration Guide

### 1. Dropdown Component Migration

#### Current ng-bootstrap Implementation:
```html
<div ngbDropdown class="d-inline-block me-3">
  <button class="btn btn-outline-secondary" ngbDropdownToggle>
    All Active Users
  </button>
  <div ngbDropdownMenu>
    <button ngbDropdownItem>Active Users</button>
    <button ngbDropdownItem>Inactive Users</button>
    <button ngbDropdownItem>All Users</button>
  </div>
</div>
```

#### Angular Material Equivalent:
```html
<button mat-button [matMenuTriggerFor]="userFilterMenu">
  All Active Users
</button>
<mat-menu #userFilterMenu="matMenu">
  <button mat-menu-item>Active Users</button>
  <button mat-menu-item>Inactive Users</button>
  <button mat-menu-item>All Users</button>
</mat-menu>
```

#### Required Imports:
```typescript
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
```

### 2. Modal Component Migration

#### Current ng-bootstrap Implementation:
```typescript
// Service injection
constructor(private modalService: NgbModal) {}

// Opening modal
openUserDetailsModal(content: any) {
  this.modalService.open(content, { size: 'lg' });
}
```

```html
<ng-template #userDetailsModal let-modal>
  <div class="modal-header">
    <h5 class="modal-title">User Information</h5>
    <button type="button" class="btn-close" (click)="modal.dismiss()"></button>
  </div>
  <div class="modal-body">
    <!-- Content -->
  </div>
</ng-template>
```

#### Angular Material Equivalent:
```typescript
// Service injection
constructor(private dialog: MatDialog) {}

// Opening dialog
openUserDetailsModal() {
  this.dialog.open(UserDetailsDialogComponent, {
    width: '600px',
    data: { user: this.user }
  });
}
```

```typescript
// Separate dialog component
@Component({
  template: `
    <h2 mat-dialog-title>User Information</h2>
    <mat-dialog-content>
      <!-- Content -->
    </mat-dialog-content>
    <mat-dialog-actions>
      <button mat-button mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `
})
export class UserDetailsDialogComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
```

#### Required Imports:
```typescript
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
```

## Additional Angular Material Components for Bootstrap Replacements

| Bootstrap Component | Angular Material Equivalent | Module Required |
|-------------------|----------------------------|-----------------|
| `.btn` | `mat-button` | `MatButtonModule` |
| `.btn-primary` | `mat-raised-button color="primary"` | `MatButtonModule` |
| `.card` | `mat-card` | `MatCardModule` |
| `.form-control` | `mat-form-field` + `matInput` | `MatFormFieldModule`, `MatInputModule` |
| `.form-select` | `mat-select` | `MatSelectModule` |
| `.form-check` (checkbox) | `mat-checkbox` | `MatCheckboxModule` |
| `.form-check` (radio) | `mat-radio-group` + `mat-radio-button` | `MatRadioModule` |
| `.table` | `mat-table` | `MatTableModule` |
| `.pagination` | `mat-paginator` | `MatPaginatorModule` |
| `.badge` | `mat-chip` | `MatChipsModule` |
| `.alert` | `mat-snack-bar` (service) | `MatSnackBarModule` |

## Required Angular Material Dependencies

Add to `package.json`:
```json
{
  "dependencies": {
    "@angular/material": "^18.2.0",
    "@angular/cdk": "^18.2.0"
  }
}
```

## Module Imports Required

```typescript
// app.config.ts or app.module.ts
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
```

## Migration Complexity Assessment

| Component | Migration Complexity | Reason |
|-----------|---------------------|---------|
| `NgbDropdown` | **Low** | Direct API mapping available |
| `NgbModal` | **Medium** | Requires component creation instead of templates |
| Bootstrap CSS Classes | **High** | Requires significant HTML restructuring |

## Key Differences to Consider

1. **Template vs Component**: Angular Material dialogs require separate components instead of inline templates
2. **Styling**: Material Design has different visual patterns than Bootstrap
3. **API Differences**: Some directives work differently (e.g., menu triggers)
4. **Theming**: Angular Material uses a different theming system
5. **Icons**: Material Icons instead of Bootstrap Icons

## Migration Steps Recommendation

1. **Phase 1**: Replace ng-bootstrap components (Dropdown, Modal)
2. **Phase 2**: Replace Bootstrap form components with Material equivalents
3. **Phase 3**: Replace Bootstrap layout with Angular Flex Layout or CSS Grid
4. **Phase 4**: Implement Material Design theming

## Files That Need Updates

Based on current usage:
- `src/app/user-list/user-list.component.html` - Dropdown components
- `src/app/user-list/user-list.component.ts` - Import changes
- `src/app/user-detail/user-detail.component.html` - Modal template
- `src/app/user-detail/user-detail.component.ts` - Modal service
- `src/app/app.config.ts` - Module imports
- `package.json` - Dependencies

---
*Generated based on bootstrap-components-inventory.md analysis*