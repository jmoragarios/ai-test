# ng-bootstrap to Angular Material Migration Mapping

This document maps ng-bootstrap components currently used in this project to their Angular Material equivalents.

## 1. ng-bootstrap → Angular Material Component Mapping

### Dropdowns

| ng-bootstrap | Angular Material | Module | Notes |
|-------------|------------------|---------|-------|
| `ngbDropdown` | `mat-menu` | `MatMenuModule` | Angular Material uses `mat-menu` with `matMenuTriggerFor` |
| `ngbDropdownToggle` | `matMenuTriggerFor` | `MatMenuModule` | Applied as directive on trigger button |
| `ngbDropdownMenu` | `<mat-menu>` | `MatMenuModule` | Container element for menu items |
| `ngbDropdownItem` | `<button mat-menu-item>` | `MatMenuModule` | Individual menu items |

**Migration example:**

```typescript path=null start=null
// ng-bootstrap
<div ngbDropdown>
  <button ngbDropdownToggle>Actions</button>
  <div ngbDropdownMenu>
    <button ngbDropdownItem>Edit</button>
    <button ngbDropdownItem>Delete</button>
  </div>
</div>

// Angular Material
<button [matMenuTriggerFor]="menu">Actions</button>
<mat-menu #menu="matMenu">
  <button mat-menu-item>Edit</button>
  <button mat-menu-item>Delete</button>
</mat-menu>
```

### Modal

| ng-bootstrap | Angular Material | Module | Notes |
|-------------|------------------|---------|-------|
| `NgbModal` service | `MatDialog` service | `MatDialogModule` | Programmatically opens dialogs |
| `<ng-template>` with modal | Component-based dialog | `MatDialogModule` | Material uses separate component classes for dialog content |
| `modal.close()` | `dialogRef.close()` | `MatDialogModule` | Returned from `dialog.open()` |
| `modal.dismiss()` | `dialogRef.close()` | `MatDialogModule` | Same method, can pass different data |

**Migration example:**

```typescript path=null start=null
// ng-bootstrap
constructor(private modalService: NgbModal) {}

openModal(content: any) {
  this.modalService.open(content, { size: 'lg' });
}

// Angular Material
constructor(private dialog: MatDialog) {}

openDialog() {
  this.dialog.open(UserDetailsDialogComponent, {
    width: '600px',
    data: { user: this.user }
  });
}
```

## 2. Bootstrap CSS Classes → Angular Material Components

These are the native Bootstrap components that should be replaced with Angular Material equivalents.

### Buttons

| Bootstrap Classes | Angular Material | Module | Notes |
|------------------|------------------|---------|-------|
| `.btn .btn-primary` | `<button mat-raised-button color="primary">` | `MatButtonModule` | Raised button with primary color |
| `.btn .btn-outline-secondary` | `<button mat-stroked-button>` | `MatButtonModule` | Outlined button |
| `.btn .btn-success` | `<button mat-raised-button color="accent">` | `MatButtonModule` | Use accent or custom theme color |
| `.btn .btn-sm` | `<button mat-button>` (adjust with CSS) | `MatButtonModule` | Material has fixed sizes, customize via CSS |
| `.btn-close` | `<button mat-icon-button><mat-icon>close</mat-icon></button>` | `MatButtonModule`, `MatIconModule` | Icon button with close icon |

### Cards

| Bootstrap Classes | Angular Material | Module | Notes |
|------------------|------------------|---------|-------|
| `.card` | `<mat-card>` | `MatCardModule` | Container component |
| `.card-header` | `<mat-card-header>` | `MatCardModule` | Header section |
| `.card-body` | `<mat-card-content>` | `MatCardModule` | Main content area |
| `.card-title` | `<mat-card-title>` | `MatCardModule` | Title within header |
| `.card-footer` | `<mat-card-actions>` | `MatCardModule` | Footer/actions area |

### Tables

| Bootstrap Classes | Angular Material | Module | Notes |
|------------------|------------------|---------|-------|
| `.table` | `<table mat-table>` or `<mat-table>` | `MatTableModule` | Data table component |
| `.table-hover` | Built-in hover styles | `MatTableModule` | Material tables have hover by default |
| `.table-responsive` | CSS or `<div class="mat-elevation-z8">` | `MatTableModule` | Use Material's elevation system |

**Note:** Angular Material table is more feature-rich with built-in sorting, pagination, and filtering.

### Forms

| Bootstrap Classes | Angular Material | Module | Notes |
|------------------|------------------|---------|-------|
| `.form-control` (text input) | `<mat-form-field><input matInput></mat-form-field>` | `MatInputModule`, `MatFormFieldModule` | Input with Material styling |
| `.form-select` | `<mat-form-field><mat-select>` | `MatSelectModule`, `MatFormFieldModule` | Dropdown select |
| `.form-label` | `<mat-label>` | `MatFormFieldModule` | Label inside form field |
| `.form-check .form-switch` | `<mat-slide-toggle>` | `MatSlideToggleModule` | Toggle switch |
| `.form-check-input` (checkbox) | `<mat-checkbox>` | `MatCheckboxModule` | Checkbox component |

### Badges

| Bootstrap Classes | Angular Material | Module | Notes |
|------------------|------------------|---------|-------|
| `.badge` | `<span matBadge>` or `<mat-chip>` | `MatBadgeModule` or `MatChipsModule` | Badge overlay or chip component |
| `.badge .bg-success` | `<mat-chip color="accent">` | `MatChipsModule` | Use themed colors |
| `.badge .bg-danger` | `<mat-chip color="warn">` | `MatChipsModule` | Warn color for errors/danger |

### Alerts

| Bootstrap Classes | Angular Material | Module | Notes |
|------------------|------------------|---------|-------|
| `.alert .alert-info` | `<mat-card>` with custom styling or Snackbar | `MatCardModule` or `MatSnackBarModule` | Card for persistent, snackbar for temporary |
| `.alert .alert-danger` | `<mat-error>` in forms or snackbar | `MatFormFieldModule`, `MatSnackBarModule` | For form errors or notifications |

### Pagination

| Bootstrap Classes | Angular Material | Module | Notes |
|------------------|------------------|---------|-------|
| `.pagination` | `<mat-paginator>` | `MatPaginatorModule` | Built-in paginator component |
| `.page-item`, `.page-link` | N/A | `MatPaginatorModule` | Material paginator handles all markup |

### Input Group

| Bootstrap Classes | Angular Material | Module | Notes |
|------------------|------------------|---------|-------|
| `.input-group` | `<mat-form-field>` with prefix/suffix | `MatFormFieldModule` | Use `matPrefix` or `matSuffix` directives |

**Example:**

```typescript path=null start=null
// Bootstrap
<div class="input-group">
  <input type="text" class="form-control">
  <button class="btn btn-outline-secondary">
    <i class="bi bi-x"></i>
  </button>
</div>

// Angular Material
<mat-form-field>
  <input matInput>
  <button mat-icon-button matSuffix>
    <mat-icon>close</mat-icon>
  </button>
</mat-form-field>
```

## 3. Installation & Setup

To migrate to Angular Material, install the required packages:

```bash path=null start=null
ng add @angular/material
```

This will:
- Install Angular Material, CDK, and Animations
- Add Material theme to your styles
- Set up global typography
- Add Material icons

## 4. Common Modules Needed for This Project

Based on current usage, you'll need to import:

```typescript path=null start=null
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
```

## 5. Key Differences & Migration Tips

### Styling Philosophy
- **Bootstrap**: Utility-first CSS classes (e.g., `d-flex`, `mb-4`, `text-muted`)
- **Material**: Component-based with built-in styles; less reliance on utility classes
- **Tip**: You may need custom CSS or keep some Bootstrap utilities for layout

### Theming
- Bootstrap uses contextual color classes (`bg-primary`, `text-danger`)
- Material uses a theme system with `primary`, `accent`, and `warn` colors
- Define your theme in `styles.scss` or use a pre-built theme

### Form Validation
- Bootstrap: Manually add `.is-invalid` classes
- Material: Built-in error state management with `mat-error` and form field integration

### Modals/Dialogs
- Bootstrap/ng-bootstrap: Template-based with `<ng-template>`
- Material: Component-based; create separate dialog components

### Icons
- Bootstrap Icons: `<i class="bi bi-icon-name">`
- Material Icons: `<mat-icon>icon_name</mat-icon>` (uses Material Icons font or SVG)

## 6. Migration Checklist

- [ ] Install Angular Material: `ng add @angular/material`
- [ ] Choose and configure a Material theme
- [ ] Replace `NgbDropdownModule` with `MatMenuModule` in user-list component
- [ ] Convert `NgbModal` to `MatDialog` with a dialog component for user-detail modal
- [ ] Replace Bootstrap buttons with Material buttons throughout
- [ ] Convert Bootstrap cards to `<mat-card>` components
- [ ] Migrate table to `<mat-table>` with sorting/pagination
- [ ] Replace form controls with `<mat-form-field>` + Material inputs/selects
- [ ] Convert badges to `<mat-chip>` components
- [ ] Replace alert with Material card or snackbar
- [ ] Replace Bootstrap pagination with `<mat-paginator>`
- [ ] Update custom SCSS to work with Material theming
- [ ] Test all interactive components (dropdowns, modals, forms)
- [ ] Remove `@ng-bootstrap/ng-bootstrap` and `bootstrap` from dependencies
- [ ] Remove Bootstrap CSS imports from `angular.json` and `styles.scss`

## 7. Resources

- [Angular Material Documentation](https://material.angular.io/)
- [Angular Material Components](https://material.angular.io/components/categories)
- [Material Design Guidelines](https://material.io/design)
- [Angular Material Theming Guide](https://material.angular.io/guide/theming)
