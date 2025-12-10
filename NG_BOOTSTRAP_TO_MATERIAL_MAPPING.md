# ng-bootstrap to Angular Material Mapping Table

## Component Mapping

| ng-bootstrap Component | Angular Material Equivalent | Module | Notes |
|------------------------|----------------------------|--------|-------|
| `NgbDropdown` | `MatMenu` | `MatMenuModule` | Use `mat-menu` with `[matMenuTriggerFor]` |
| `ngbDropdownToggle` | `[matMenuTriggerFor]` | `MatMenuModule` | Trigger directive for menu |
| `ngbDropdownMenu` | `<mat-menu>` | `MatMenuModule` | Menu container |
| `ngbDropdownItem` | `<button mat-menu-item>` | `MatMenuModule` | Menu item button |
| `NgbModal` | `MatDialog` | `MatDialogModule` | Service-based dialog system |
| `ng-template` (modal) | Component class | `MatDialogModule` | Create separate component for dialog content |
| `modal-header` | `<h2 mat-dialog-title>` | `MatDialogModule` | Dialog title |
| `modal-body` | `<mat-dialog-content>` | `MatDialogModule` | Dialog content area |
| `modal-footer` | `<mat-dialog-actions>` | `MatDialogModule` | Dialog action buttons |
| `btn-close` | `<button mat-icon-button>` | `MatButtonModule` + `MatIconModule` | Use with `<mat-icon>close</mat-icon>` |

## Bootstrap CSS to Angular Material Mapping

| Bootstrap Class | Angular Material Equivalent | Module | Notes |
|-----------------|----------------------------|--------|-------|
| `navbar` | `<mat-toolbar>` | `MatToolbarModule` | Top navigation bar |
| `breadcrumb` | `<mat-breadcrumb>` (custom) | N/A | No native component, use custom implementation |
| `btn` | `<button mat-button>` | `MatButtonModule` | Basic button |
| `btn-primary` | `<button mat-raised-button color="primary">` | `MatButtonModule` | Raised primary button |
| `btn-outline-*` | `<button mat-stroked-button>` | `MatButtonModule` | Outlined button |
| `form-control` | `<mat-form-field><input matInput></mat-form-field>` | `MatInputModule` + `MatFormFieldModule` | Text input |
| `form-select` | `<mat-select>` | `MatSelectModule` + `MatFormFieldModule` | Dropdown select |
| `form-check` (checkbox) | `<mat-checkbox>` | `MatCheckboxModule` | Checkbox |
| `form-switch` | `<mat-slide-toggle>` | `MatSlideToggleModule` | Toggle switch |
| `card` | `<mat-card>` | `MatCardModule` | Card container |
| `card-header` | `<mat-card-header>` | `MatCardModule` | Card header |
| `card-body` | `<mat-card-content>` | `MatCardModule` | Card content |
| `card-footer` | `<mat-card-actions>` | `MatCardModule` | Card actions |
| `table` | `<mat-table>` or `<table mat-table>` | `MatTableModule` | Data table |
| `badge` | `<span matBadge>` or custom | `MatBadgeModule` | Badge/chip |
| `alert` | `<mat-snackbar>` or custom | `MatSnackBarModule` | Alert/notification |
| `pagination` | `<mat-paginator>` | `MatPaginatorModule` | Pagination control |
| Bootstrap Icons | `<mat-icon>` | `MatIconModule` | Material Icons or custom icon set |

## Required Angular Material Packages

```bash
ng add @angular/material
```

### Core Modules Needed for Current Project
- `MatToolbarModule` - Navigation bar
- `MatButtonModule` - Buttons
- `MatIconModule` - Icons
- `MatMenuModule` - Dropdown menus
- `MatDialogModule` - Modals
- `MatFormFieldModule` - Form field wrapper
- `MatInputModule` - Text inputs
- `MatSelectModule` - Select dropdowns
- `MatCheckboxModule` - Checkboxes
- `MatSlideToggleModule` - Toggle switches
- `MatCardModule` - Cards
- `MatTableModule` - Tables
- `MatPaginatorModule` - Pagination
- `MatBadgeModule` - Badges
- `MatChipsModule` - Chips (alternative to badges)

## Migration Notes

1. **Dropdowns**: Replace `ngbDropdown` with `matMenu` - requires refactoring from directive-based to trigger-based approach
2. **Modals**: Replace `NgbModal` service with `MatDialog` service - requires creating separate component classes for dialog content
3. **Forms**: Wrap all form controls in `<mat-form-field>` for consistent styling
4. **Tables**: Consider using `MatTableModule` with data source for better performance
5. **Icons**: Replace Bootstrap Icons with Material Icons or configure custom icon set
6. **Theming**: Configure Material theme in `styles.scss` to match current color scheme
