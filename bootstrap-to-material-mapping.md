# Bootstrap/ng-bootstrap to Angular Material Migration Mapping

**Project:** ai-test  
**Date:** December 16, 2025  
**Source:** Bootstrap 5.3.2 + ng-bootstrap 17.0.0  
**Target:** Angular Material (recommended version 18.x to match Angular 18)

---

## Table of Contents
1. [ng-bootstrap JavaScript Components](#ng-bootstrap-javascript-components)
2. [Bootstrap CSS Components](#bootstrap-css-components)
3. [Form Components](#form-components)
4. [Layout & Navigation](#layout--navigation)
5. [Data Display](#data-display)
6. [Feedback Components](#feedback-components)
7. [Utility Classes & Theming](#utility-classes--theming)
8. [Icons](#icons)
9. [Migration Complexity Guide](#migration-complexity-guide)

---

## ng-bootstrap JavaScript Components

### 1. Dropdown Component

| Bootstrap/ng-bootstrap | Angular Material | Migration Notes |
|------------------------|------------------|-----------------|
| `NgbDropdownModule` | `MatMenuModule` | Different API and behavior |
| `ngbDropdown` | `mat-menu` | Material uses trigger + menu pattern |
| `ngbDropdownToggle` | `[matMenuTriggerFor]="menu"` | Applied to button element |
| `ngbDropdownMenu` | `<mat-menu #menu>` | Template reference variable required |
| `ngbDropdownItem` | `<button mat-menu-item>` | Must be button or anchor |
| `placement="bottom-end"` | `xPosition="before"/"after"` `yPosition="below"/"above"` | Different positioning API |
| `container="body"` | `[hasBackdrop]="false"` (optional) | Material handles positioning differently |

**Code Example:**

**Before (ng-bootstrap):**
```html
<div ngbDropdown placement="bottom-end" container="body">
  <button ngbDropdownToggle>Actions</button>
  <div ngbDropdownMenu>
    <button ngbDropdownItem>Edit</button>
    <button ngbDropdownItem>Delete</button>
  </div>
</div>
```

**After (Angular Material):**
```html
<button [matMenuTriggerFor]="menu">Actions</button>
<mat-menu #menu="matMenu" xPosition="before">
  <button mat-menu-item>Edit</button>
  <button mat-menu-item>Delete</button>
</mat-menu>
```

**TypeScript Import:**
```typescript
// Before
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

// After
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
```

---

### 2. Modal Component

| Bootstrap/ng-bootstrap | Angular Material | Migration Notes |
|------------------------|------------------|-----------------|
| `NgbModal` service | `MatDialog` service | Similar service-based approach |
| `modalService.open(content, options)` | `dialog.open(Component, config)` | Material requires component, not template |
| `<ng-template #modal>` | Separate component class | Must create dedicated dialog component |
| `let-modal` | `@Inject(MAT_DIALOG_DATA)` | Data passed via injection |
| `modal.dismiss()` | `dialogRef.close()` | Similar API |
| `modal.close(result)` | `dialogRef.close(result)` | Identical pattern |
| `size: 'lg'` | `width: '600px'` / `maxWidth: '80vw'` | Explicit width instead of size presets |
| `.modal-header` | `<h2 mat-dialog-title>` | Semantic components |
| `.modal-body` | `<mat-dialog-content>` | Scrollable by default |
| `.modal-footer` | `<mat-dialog-actions>` | Button container |

**Code Example:**

**Before (ng-bootstrap):**
```typescript
// Component
constructor(private modalService: NgbModal) {}

openModal(content: any) {
  this.modalService.open(content, { size: 'lg' });
}
```

```html
<ng-template #userModal let-modal>
  <div class="modal-header">
    <h5>User Details</h5>
    <button (click)="modal.dismiss()">×</button>
  </div>
  <div class="modal-body">Content here</div>
  <div class="modal-footer">
    <button (click)="modal.close()">Close</button>
  </div>
</ng-template>
```

**After (Angular Material):**
```typescript
// Parent Component
constructor(private dialog: MatDialog) {}

openModal() {
  const dialogRef = this.dialog.open(UserModalComponent, {
    width: '600px',
    data: { userId: this.userId }
  });
  
  dialogRef.afterClosed().subscribe(result => {
    // Handle result
  });
}

// UserModalComponent (separate file)
@Component({
  selector: 'app-user-modal',
  template: `
    <h2 mat-dialog-title>User Details</h2>
    <mat-dialog-content>Content here</mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button [mat-dialog-close]>Close</button>
    </mat-dialog-actions>
  `
})
export class UserModalComponent {
  constructor(
    public dialogRef: MatDialogRef<UserModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
}
```

**TypeScript Import:**
```typescript
// Before
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

// After
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
```

---

## Bootstrap CSS Components

### 3. Navigation Components

#### Navbar

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.navbar` | `<mat-toolbar>` | Simpler API, less configuration |
| `.navbar-light` / `.navbar-dark` | `color="primary"/"accent"/"warn"` | Theme-based colors |
| `.navbar-expand-lg` | Not needed | Material toolbar is responsive by default |
| `.navbar-brand` | Regular content in toolbar | No special class needed |
| `.nav-item` | `<button mat-button>` in toolbar | Use Material buttons |
| `.navbar-nav` | `<mat-toolbar-row>` | For multi-row toolbars |

**Code Example:**

**Before (Bootstrap):**
```html
<nav class="navbar navbar-expand-lg navbar-light bg-white">
  <div class="container-fluid">
    <a class="navbar-brand" [routerLink]="['/']">Logo</a>
    <div class="ms-auto">
      <i class="bi bi-bell"></i>
      <i class="bi bi-person-circle"></i>
    </div>
  </div>
</nav>
```

**After (Angular Material):**
```html
<mat-toolbar color="primary">
  <a mat-button [routerLink]="['/']">Logo</a>
  <span class="spacer"></span>
  <button mat-icon-button>
    <mat-icon>notifications</mat-icon>
  </button>
  <button mat-icon-button>
    <mat-icon>account_circle</mat-icon>
  </button>
</mat-toolbar>
```

```scss
.spacer {
  flex: 1 1 auto;
}
```

**Modules:**
```typescript
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
```

---

#### Breadcrumb

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.breadcrumb` | Custom component or use a library | No native Material breadcrumb |
| `.breadcrumb-item` | `<a mat-button>` with separators | Build custom with Material buttons |
| - | Alternative: Use `xng-breadcrumb` library | Third-party solution |

**Code Example:**

**After (Angular Material - Custom):**
```html
<nav aria-label="breadcrumb">
  <div class="breadcrumb-container">
    <a mat-button [routerLink]="['/']">Home</a>
    <mat-icon>chevron_right</mat-icon>
    <span>User Management</span>
  </div>
</nav>
```

**Modules:**
```typescript
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
```

---

### 4. Card Component

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.card` | `<mat-card>` | Very similar concept |
| `.card-body` | `<mat-card-content>` | Semantic component |
| `.card-title` | `<mat-card-title>` | Inside `<mat-card-header>` |
| `.card-subtitle` | `<mat-card-subtitle>` | Inside `<mat-card-header>` |
| `.card-header` | `<mat-card-header>` | Semantic component |
| `.card-footer` | `<mat-card-actions>` | For buttons |
| `.shadow-sm` | `elevation` attribute | Material elevation system (0-24) |

**Code Example:**

**Before (Bootstrap):**
```html
<div class="card shadow-sm">
  <div class="card-body">
    <h4 class="card-title">Edit User</h4>
    <p>Content here</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-primary">Save</button>
  </div>
</div>
```

**After (Angular Material):**
```html
<mat-card>
  <mat-card-header>
    <mat-card-title>Edit User</mat-card-title>
  </mat-card-header>
  <mat-card-content>
    <p>Content here</p>
  </mat-card-content>
  <mat-card-actions align="end">
    <button mat-raised-button color="primary">Save</button>
  </mat-card-actions>
</mat-card>
```

**Modules:**
```typescript
import { MatCardModule } from '@angular/material/card';
```

---

## Form Components

### 5. Form Controls

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.form-control` (input) | `<mat-form-field><input matInput></mat-form-field>` | Wrapper required |
| `.form-label` | `<mat-label>` inside form field | Built into form field |
| `.form-select` | `<mat-select>` | Different component entirely |
| `<option>` | `<mat-option>` | Used with mat-select |
| `.form-check` | `<mat-checkbox>` | Standalone component |
| `.form-check-input` (checkbox) | `<mat-checkbox>` | Single component |
| `.form-switch` | `<mat-slide-toggle>` | Material toggle switch |
| Radio buttons | `<mat-radio-group><mat-radio-button>` | Grouped component |
| `.input-group` | `matPrefix` / `matSuffix` directives | Inside form field |
| `.was-validated` | Form field + validators | Automatic error display |

**Code Example:**

**Before (Bootstrap):**
```html
<label class="form-label" for="email">Email</label>
<input type="email" class="form-control" id="email" [(ngModel)]="user.email">

<select class="form-select" [(ngModel)]="user.timeZone">
  <option *ngFor="let tz of timeZones" [value]="tz">{{ tz }}</option>
</select>

<div class="form-check form-switch">
  <input class="form-check-input" type="checkbox" [(ngModel)]="user.active">
  <label class="form-check-label">Active</label>
</div>

<div class="input-group">
  <input type="text" class="form-control" placeholder="Search">
  <button class="btn btn-outline-secondary">
    <i class="bi bi-search"></i>
  </button>
</div>
```

**After (Angular Material):**
```html
<mat-form-field appearance="outline">
  <mat-label>Email</mat-label>
  <input matInput type="email" [(ngModel)]="user.email">
  <mat-error *ngIf="emailControl.hasError('email')">
    Please enter a valid email
  </mat-error>
</mat-form-field>

<mat-form-field appearance="outline">
  <mat-label>Time Zone</mat-label>
  <mat-select [(ngModel)]="user.timeZone">
    <mat-option *ngFor="let tz of timeZones" [value]="tz">
      {{ tz }}
    </mat-option>
  </mat-select>
</mat-form-field>

<mat-slide-toggle [(ngModel)]="user.active">
  Active
</mat-slide-toggle>

<mat-form-field appearance="outline">
  <mat-label>Search</mat-label>
  <input matInput placeholder="Search">
  <button mat-icon-button matSuffix>
    <mat-icon>search</mat-icon>
  </button>
</mat-form-field>
```

**Modules:**
```typescript
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatRadioModule } from '@angular/material/radio';
```

**Form Field Appearances:**
- `appearance="fill"` (default)
- `appearance="outline"` (similar to Bootstrap)
- `appearance="legacy"` (deprecated)

---

### 6. Buttons

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.btn` | `mat-button` | Basic flat button |
| `.btn-primary` | `mat-raised-button color="primary"` | Raised with color |
| `.btn-secondary` | `mat-raised-button` (default color) | Uses theme color |
| `.btn-success` | `mat-raised-button color="accent"` | Map to accent theme |
| `.btn-danger` | `mat-raised-button color="warn"` | Warn color |
| `.btn-outline-*` | `mat-stroked-button color="*"` | Outlined style |
| `.btn-sm` | No size variants | Use custom CSS if needed |
| `.btn-lg` | No size variants | Use custom CSS if needed |
| Button in toolbar | `mat-button` in toolbar | Flat buttons in toolbars |
| Icon button | `mat-icon-button` | For icon-only buttons |
| `.btn-close` | `mat-icon-button` with close icon | No special class |

**Code Example:**

**Before (Bootstrap):**
```html
<button class="btn btn-primary">Save</button>
<button class="btn btn-success">Create User</button>
<button class="btn btn-outline-secondary">Cancel</button>
<button class="btn btn-outline-danger">Delete</button>
<button class="btn btn-sm btn-outline-secondary">Actions</button>
```

**After (Angular Material):**
```html
<button mat-raised-button color="primary">Save</button>
<button mat-raised-button color="accent">Create User</button>
<button mat-stroked-button>Cancel</button>
<button mat-stroked-button color="warn">Delete</button>
<button mat-button>Actions</button>
```

**Button Types:**
- `mat-button` - Flat button (like btn-link)
- `mat-raised-button` - Raised button with shadow (like btn)
- `mat-stroked-button` - Outlined button (like btn-outline)
- `mat-flat-button` - Flat with background color
- `mat-icon-button` - Icon-only button
- `mat-fab` - Floating action button
- `mat-mini-fab` - Small floating action button

**Modules:**
```typescript
import { MatButtonModule } from '@angular/material/button';
```

---

## Data Display

### 7. Tables

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.table` | `<table mat-table>` or `<mat-table>` | Two syntaxes available |
| `.table-hover` | Built-in hover | Automatic with Material |
| `.table-responsive` | Native responsive | Built-in scrolling |
| `.table-light` | Theme-based | Use Material theming |
| `<thead>` | `<ng-container matColumnDef>` | Column-based definition |
| `<th>` | `<th mat-header-cell>` | In header row definition |
| `<tbody>` | Data source binding | Reactive data binding |
| `<tr>` | `<tr mat-row>` | Row definition |
| `<td>` | `<td mat-cell>` | In column definition |
| Manual pagination | `<mat-paginator>` | Built-in component |
| Sorting (manual) | `matSort` directive | Built-in sorting |

**Code Example:**

**Before (Bootstrap):**
```html
<div class="table-responsive">
  <table class="table table-hover">
    <thead class="table-light">
      <tr>
        <th>Name</th>
        <th>User ID</th>
        <th>Access</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let user of users">
        <td>{{ user.name }}</td>
        <td>{{ user.username }}</td>
        <td>{{ user.role }}</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- Manual pagination -->
<ul class="pagination">
  <li class="page-item"><a class="page-link" href="#">1</a></li>
</ul>
```

**After (Angular Material):**
```html
<table mat-table [dataSource]="dataSource" matSort>
  <!-- Name Column -->
  <ng-container matColumnDef="name">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
    <td mat-cell *matCellDef="let user">{{ user.name }}</td>
  </ng-container>

  <!-- User ID Column -->
  <ng-container matColumnDef="username">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>User ID</th>
    <td mat-cell *matCellDef="let user">{{ user.username }}</td>
  </ng-container>

  <!-- Access Column -->
  <ng-container matColumnDef="role">
    <th mat-header-cell *matHeaderCellDef>Access</th>
    <td mat-cell *matCellDef="let user">{{ user.role }}</td>
  </ng-container>

  <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
  <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
</table>

<mat-paginator [pageSizeOptions]="[5, 10, 20]" 
               showFirstLastButtons>
</mat-paginator>
```

```typescript
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

export class UserListComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['name', 'username', 'role'];
  dataSource = new MatTableDataSource(this.users);
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
```

**Modules:**
```typescript
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
```

---

### 8. Badges

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.badge` | `<mat-chip>` or custom styling | Material chips are more featured |
| `.bg-primary` | `<mat-chip color="primary">` | Theme colors |
| `.bg-success` | `<mat-chip color="accent">` | Map to accent |
| `.bg-danger` | `<mat-chip color="warn">` | Warn color |
| `.bg-light` | `<mat-chip>` default | Default styling |
| `.badge.rounded-pill` | `<mat-chip>` default | Chips are rounded |
| Status badges | `<mat-chip selected>` | Selected state for active status |

**Code Example:**

**Before (Bootstrap):**
```html
<span class="badge bg-light text-dark">{{ user.role }}</span>
<span class="badge bg-success">Active</span>
<span class="badge bg-danger">Inactive</span>
```

**After (Angular Material):**
```html
<mat-chip>{{ user.role }}</mat-chip>
<mat-chip color="accent" selected>Active</mat-chip>
<mat-chip color="warn" selected>Inactive</mat-chip>
```

**For Multiple Badges:**
```html
<mat-chip-set aria-label="User roles">
  <mat-chip>{{ user.role }}</mat-chip>
  <mat-chip color="accent">Active</mat-chip>
</mat-chip-set>
```

**Modules:**
```typescript
import { MatChipsModule } from '@angular/material/chips';
```

---

## Feedback Components

### 9. Alerts

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.alert` | `<mat-card>` with custom class or `MatSnackBar` | No direct equivalent |
| `.alert-info` | `<mat-card>` with color styling | Custom styling needed |
| `.alert-success` | `MatSnackBar` for notifications | Temporary messages |
| `.alert-warning` | `<mat-card>` or dialog | Contextual warnings |
| `.alert-danger` | `<mat-card>` or error dialog | Error display |
| `.alert-dismissible` | `MatSnackBar` with action | Auto-dismiss or manual |

**Code Example:**

**Before (Bootstrap):**
```html
<div class="alert alert-info">
  <i class="bi bi-info-circle me-2"></i>
  This is a read-only view of the user's information.
</div>
```

**After (Angular Material) - Static Alert:**
```html
<mat-card class="info-banner">
  <mat-card-content>
    <mat-icon>info</mat-icon>
    This is a read-only view of the user's information.
  </mat-card-content>
</mat-card>
```

```scss
.info-banner {
  background-color: #e3f2fd;
  color: #0277bd;
  margin-bottom: 16px;
}
```

**After (Angular Material) - Toast/Snackbar:**
```typescript
constructor(private snackBar: MatSnackBar) {}

showSuccess() {
  this.snackBar.open('User saved successfully!', 'Close', {
    duration: 3000,
    horizontalPosition: 'end',
    verticalPosition: 'top',
    panelClass: ['success-snackbar']
  });
}
```

**Modules:**
```typescript
import { MatSnackBarModule } from '@angular/material/snack-bar';
```

---

### 10. Pagination

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.pagination` | `<mat-paginator>` | Full-featured component |
| `.page-item` | Built into paginator | No manual items needed |
| `.page-link` | Built into paginator | Automatic rendering |
| `.pagination-sm` | `[pageSize]` configuration | Configurable options |
| Previous/Next | Built-in navigation | Automatic arrows |
| Page numbers | Configurable display | Can show/hide |

**Code Example:**

**Before (Bootstrap):**
```html
<nav aria-label="Page navigation">
  <ul class="pagination pagination-sm">
    <li class="page-item disabled">
      <a class="page-link" href="#">&laquo;</a>
    </li>
    <li class="page-item active"><a class="page-link" href="#">1</a></li>
    <li class="page-item"><a class="page-link" href="#">&raquo;</a></li>
  </ul>
</nav>
```

**After (Angular Material):**
```html
<mat-paginator 
  [length]="totalItems"
  [pageSize]="10"
  [pageSizeOptions]="[5, 10, 25, 100]"
  (page)="onPageChange($event)"
  showFirstLastButtons>
</mat-paginator>
```

**Modules:**
```typescript
import { MatPaginatorModule } from '@angular/material/paginator';
```

---

## Layout & Navigation

### 11. Layout Utilities

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| `.container` / `.container-fluid` | Custom CSS or Flex Layout | No built-in container |
| `.row` / `.col-*` | CSS Grid or Flex Layout | Use modern CSS |
| `.d-flex` | `fxLayout="row"` (Flex Layout) | Angular Flex Layout library |
| `.justify-content-*` | `fxLayoutAlign="start/center/end"` | Flex Layout or CSS |
| `.align-items-*` | `fxLayoutAlign` | Flex Layout or CSS |
| Responsive classes | `fxLayout.gt-sm="row"` | Flex Layout breakpoints |

**Recommendation:** Use CSS Grid/Flexbox directly or Angular Flex Layout library

**Code Example:**

**Before (Bootstrap):**
```html
<div class="container-fluid">
  <div class="row">
    <div class="col-md-6">Column 1</div>
    <div class="col-md-6">Column 2</div>
  </div>
</div>

<div class="d-flex justify-content-between align-items-center">
  <span>Left</span>
  <span>Right</span>
</div>
```

**After (Modern CSS):**
```html
<div class="container">
  <div class="grid-2-col">
    <div>Column 1</div>
    <div>Column 2</div>
  </div>
</div>

<div class="flex-between">
  <span>Left</span>
  <span>Right</span>
</div>
```

```scss
.container {
  padding: 16px;
}

.grid-2-col {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

**Or with Angular Flex Layout:**
```html
<div fxLayout="row" fxLayoutGap="16px" fxLayout.lt-md="column">
  <div fxFlex="50">Column 1</div>
  <div fxFlex="50">Column 2</div>
</div>

<div fxLayout="row" fxLayoutAlign="space-between center">
  <span>Left</span>
  <span>Right</span>
</div>
```

---

## Icons

### 12. Icon Systems

| Bootstrap Icons | Angular Material Icons | Migration Notes |
|----------------|------------------------|-----------------|
| `<i class="bi bi-bell">` | `<mat-icon>notifications</mat-icon>` | Different icon names |
| `<i class="bi bi-person-circle">` | `<mat-icon>account_circle</mat-icon>` | Material Design icons |
| `<i class="bi bi-search">` | `<mat-icon>search</mat-icon>` | Icon fonts included |
| `<i class="bi bi-pencil">` | `<mat-icon>edit</mat-icon>` | Different naming convention |
| `<i class="bi bi-trash">` | `<mat-icon>delete</mat-icon>` | Standard Material icons |
| `<i class="bi bi-eye">` | `<mat-icon>visibility</mat-icon>` | More descriptive names |
| Custom size styling | `[fontSet]` / `[fontIcon]` | Size via CSS or inline |

**Icon Name Mapping:**

| Bootstrap Icon | Material Icon | Notes |
|----------------|---------------|-------|
| `bi-bell` | `notifications` | Notification bell |
| `bi-person-circle` | `account_circle` | User profile |
| `bi-search` | `search` | Same |
| `bi-pencil` | `edit` | Edit/pencil |
| `bi-trash` | `delete` | Delete/trash |
| `bi-eye` | `visibility` | View/eye |
| `bi-x` / `bi-x-lg` | `close` | Close/cancel |
| `bi-check-lg` | `check` | Checkmark |
| `bi-plus-lg` | `add` | Plus/add |
| `bi-list` | `menu` | Hamburger menu |
| `bi-calendar3` | `event` / `calendar_today` | Calendar |
| `bi-info-circle` | `info` | Information |
| `bi-person-x` | `person_remove` | Remove person |
| `bi-person-check` | `person_add` | Add person |
| `bi-person-gear` | `manage_accounts` | Account settings |

**Setup:**

Add to `index.html`:
```html
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
```

Or install as package:
```bash
npm install @angular/material
```

**Code Example:**

**Before (Bootstrap Icons):**
```html
<i class="bi bi-bell me-3" style="font-size: 1.25rem;"></i>
<i class="bi bi-search me-2"></i>
<i class="bi bi-pencil me-2"></i>Edit User
```

**After (Material Icons):**
```html
<mat-icon>notifications</mat-icon>
<mat-icon>search</mat-icon>
<button mat-button>
  <mat-icon>edit</mat-icon>
  Edit User
</button>
```

**Modules:**
```typescript
import { MatIconModule } from '@angular/material/icon';
```

---

## Utility Classes & Theming

### 13. Spacing & Utilities

| Bootstrap | Angular Material | Migration Notes |
|-----------|------------------|-----------------|
| Spacing classes (`m-*`, `p-*`) | Custom CSS or use CDK | No built-in utility classes |
| `.text-*` color utilities | Material theming system | Theme-based colors |
| `.bg-*` background utilities | Material theming | Use theme colors |
| `.border-*` | Custom CSS | No utility classes |
| `.rounded-*` | Custom CSS | No utility classes |
| `.shadow-*` | `elevation` in Material components | Built into components |

**Material Theming Approach:**

Instead of utility classes, Material uses:
1. **Component color attributes:** `color="primary"`, `color="accent"`, `color="warn"`
2. **Theme variables:** Define colors in theme file
3. **Custom CSS:** Create your own utility classes if needed

**Theme Configuration:**

```scss
// Custom theme file
@use '@angular/material' as mat;

$my-primary: mat.define-palette(mat.$indigo-palette);
$my-accent: mat.define-palette(mat.$pink-palette, A200, A100, A400);
$my-warn: mat.define-palette(mat.$red-palette);

$my-theme: mat.define-light-theme((
  color: (
    primary: $my-primary,
    accent: $my-accent,
    warn: $my-warn,
  )
));

@include mat.all-component-themes($my-theme);
```

**Custom Utility Classes (if needed):**

```scss
// Create Bootstrap-like utilities
.m-0 { margin: 0; }
.m-1 { margin: 4px; }
.m-2 { margin: 8px; }
.m-3 { margin: 12px; }
.m-4 { margin: 16px; }

.p-0 { padding: 0; }
.p-1 { padding: 4px; }
.p-2 { padding: 8px; }
.p-3 { padding: 12px; }
.p-4 { padding: 16px; }

.text-center { text-align: center; }
.text-end { text-align: end; }

.d-flex { display: flex; }
.flex-column { flex-direction: column; }
.justify-content-between { justify-content: space-between; }
.align-items-center { align-items: center; }
```

---

## Migration Complexity Guide

### Complexity Levels

| Component | Complexity | Effort | Breaking Changes |
|-----------|------------|--------|------------------|
| **Buttons** | 🟢 Low | 1-2 hours | Minimal - mostly class renaming |
| **Cards** | 🟢 Low | 1-2 hours | Structure similar |
| **Forms - Basic** | 🟡 Medium | 3-4 hours | Wrapper elements required |
| **Forms - Select** | 🟡 Medium | 2-3 hours | Different component API |
| **Icons** | 🟢 Low | 2-3 hours | Name mapping needed |
| **Tables** | 🔴 High | 5-8 hours | Complete restructure required |
| **Dropdown** | 🟡 Medium | 2-3 hours | Different pattern (trigger + menu) |
| **Modal** | 🔴 High | 4-6 hours | Must create component classes |
| **Navbar** | 🟡 Medium | 2-3 hours | Simpler but different structure |
| **Badges** | 🟢 Low | 1-2 hours | Use chips instead |
| **Alerts** | 🟡 Medium | 2-3 hours | Multiple approaches needed |
| **Layout/Grid** | 🟡 Medium | 3-5 hours | Custom CSS or Flex Layout |
| **Pagination** | 🟢 Low | 1 hour | Better built-in component |

**Total Estimated Effort:** 25-40 hours for complete migration

---

## Migration Checklist

### Phase 1: Setup (2-3 hours)
- [ ] Install Angular Material: `ng add @angular/material`
- [ ] Choose and configure theme
- [ ] Set up custom theme file
- [ ] Add Material icons
- [ ] Create utility CSS classes if needed
- [ ] Update tsconfig paths if needed

### Phase 2: Component Migration (20-30 hours)

#### Low Complexity (6-8 hours)
- [ ] Replace buttons with Material buttons
- [ ] Convert badges to Material chips
- [ ] Update icons to Material icons
- [ ] Replace pagination with mat-paginator
- [ ] Convert basic cards to mat-card

#### Medium Complexity (8-12 hours)
- [ ] Migrate form inputs to Material form fields
- [ ] Convert select dropdowns to mat-select
- [ ] Replace switches with mat-slide-toggle
- [ ] Update dropdowns to Material menus
- [ ] Migrate navbar to mat-toolbar
- [ ] Convert alerts to appropriate Material component
- [ ] Update layout classes to CSS Grid/Flex

#### High Complexity (10-15 hours)
- [ ] Restructure tables to use mat-table
- [ ] Add sorting and pagination to tables
- [ ] Refactor modals to dialog components
- [ ] Create separate dialog component classes
- [ ] Update modal data passing patterns
- [ ] Test all modal interactions

### Phase 3: Styling & Theming (3-5 hours)
- [ ] Apply custom theme colors
- [ ] Create utility classes for common patterns
- [ ] Adjust spacing to match design
- [ ] Handle responsive layouts
- [ ] Test dark theme if applicable
- [ ] Fine-tune typography

### Phase 4: Testing (5-8 hours)
- [ ] Test all forms and validation
- [ ] Verify modal/dialog functionality
- [ ] Test table sorting and pagination
- [ ] Check responsive behavior
- [ ] Verify accessibility (ARIA labels)
- [ ] Cross-browser testing
- [ ] Update unit tests
- [ ] Update e2e tests

---

## Key Differences Summary

### Philosophy
- **Bootstrap:** Utility-first CSS framework with optional JavaScript
- **Material:** Component-first with built-in functionality and theming

### Styling Approach
- **Bootstrap:** CSS classes applied to HTML elements
- **Material:** Components with built-in styling and behavior

### Customization
- **Bootstrap:** Override CSS classes
- **Material:** Use theming system and component APIs

### JavaScript/TypeScript
- **Bootstrap/ng-bootstrap:** Minimal TypeScript, mostly template-driven
- **Material:** More TypeScript, programmatic APIs, reactive patterns

### Form Handling
- **Bootstrap:** Classes on native HTML elements
- **Material:** Wrapper components with integrated validation

### Responsiveness
- **Bootstrap:** Utility classes for responsive design
- **Material:** Built-in responsive behavior + custom CSS

---

## Package Installation

### Remove Bootstrap
```bash
npm uninstall bootstrap @ng-bootstrap/ng-bootstrap bootstrap-icons
```

### Install Material
```bash
ng add @angular/material
```

This will:
- Install @angular/material, @angular/cdk, @angular/animations
- Add Material theme to styles
- Add Material icons font
- Add global typography styles
- Set up animations module

### Optional: Angular Flex Layout
```bash
npm install @angular/flex-layout
```

---

## Resources

### Official Documentation
- [Angular Material](https://material.angular.io/)
- [Material Design Guidelines](https://m3.material.io/)
- [Component Examples](https://material.angular.io/components/categories)

### Migration Tools
- [Angular Material Schematics](https://material.angular.io/guide/schematics)
- Migration scripts available for some components

### Community Resources
- [Material Design Icons List](https://fonts.google.com/icons)
- [Stack Overflow: Angular Material](https://stackoverflow.com/questions/tagged/angular-material)
- [GitHub: Angular Material](https://github.com/angular/components)

---

## Notes for Your Project

Based on the inventory, your project uses:

### High Priority Components to Migrate:
1. **NgbModal → MatDialog** (2 instances in user-detail component)
2. **NgbDropdown → MatMenu** (2 instances in user-list component)
3. **Table → MatTable** (1 large table in user-list)
4. **Forms → Material Form Fields** (Multiple inputs in user-detail)

### Medium Priority:
5. **Navbar → MatToolbar** (1 in app component)
6. **Buttons** (Multiple throughout)
7. **Cards** (2-3 instances)
8. **Badges** (Status indicators)

### Low Priority:
9. **Icons** (17 icons to map)
10. **Pagination** (1 instance)
11. **Layout utilities** (CSS refactoring)

**Estimated Total Migration Time: 30-40 hours**

Good luck with your migration! 🚀
