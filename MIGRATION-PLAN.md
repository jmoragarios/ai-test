# Bootstrap to Angular Material Migration Plan

**Project:** ai-test  
**Created:** December 16, 2025  
**Estimated Duration:** 30-40 hours  
**Status:** Ready to Begin  

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Migration Goals](#migration-goals)
3. [Current State Analysis](#current-state-analysis)
4. [Migration Strategy](#migration-strategy)
5. [Detailed Phase Plan](#detailed-phase-plan)
6. [Component Migration Details](#component-migration-details)
7. [Testing Strategy](#testing-strategy)
8. [Risk Management](#risk-management)
9. [Timeline & Milestones](#timeline--milestones)
10. [Success Criteria](#success-criteria)
11. [Rollback Plan](#rollback-plan)
12. [Post-Migration Tasks](#post-migration-tasks)

---

## Executive Summary

### Overview
This migration plan outlines the complete transition from Bootstrap 5.3.2 and ng-bootstrap 17.0.0 to Angular Material 18.2.14 for the ai-test project. The migration will be executed in phases to minimize risk and ensure continuous functionality.

### Key Metrics
- **Components to migrate:** 3 main components (app, user-list, user-detail)
- **ng-bootstrap components:** 2 (NgbDropdown, NgbModal)
- **Bootstrap CSS classes:** 50+ utility and component classes
- **Icons to remap:** 17 Bootstrap Icons
- **Estimated effort:** 30-40 hours
- **Risk level:** Medium (modular approach minimizes risk)

### Approach
- **Incremental migration** - One component at a time
- **Coexistence strategy** - Bootstrap and Material side-by-side during transition
- **Testing at each step** - Verify functionality before proceeding
- **Low to high complexity** - Start with easy wins, build confidence

---

## Migration Goals

### Primary Objectives
1. ✅ **Complete transition** from Bootstrap/ng-bootstrap to Angular Material
2. ✅ **Maintain functionality** - No feature loss during migration
3. ✅ **Improve UX** - Leverage Material's enhanced components (sorting, filtering)
4. ✅ **Modern architecture** - Use latest Material patterns and best practices
5. ✅ **Clean codebase** - Remove Bootstrap dependencies completely

### Secondary Objectives
1. 📊 **Better data tables** - Implement built-in sorting and pagination
2. 🎨 **Consistent theming** - Use Material's theming system
3. ♿ **Accessibility** - Leverage Material's ARIA support
4. 📱 **Responsive design** - Maintain mobile-friendly interface
5. 🧪 **Maintainable tests** - Update tests for Material components

### Success Metrics
- [ ] Zero Bootstrap/ng-bootstrap imports remaining
- [ ] All features working identically or better
- [ ] No console errors or warnings
- [ ] All tests passing
- [ ] Build size optimized (target: similar or smaller bundle)
- [ ] Accessibility score maintained or improved

---

## Current State Analysis

### Component Inventory

#### app.component (Navigation & Layout)
**Bootstrap Usage:**
- Navbar with `.navbar`, `.navbar-light`, `.navbar-expand-lg`
- Breadcrumb navigation
- Container fluid layout
- Flexbox utilities
- 4 Bootstrap Icons

**Complexity:** 🟡 Medium  
**Estimated Time:** 2-3 hours  
**Dependencies:** None (can be done independently)

---

#### user-list.component (Main Data View)
**Bootstrap Usage:**
- 2x NgbDropdown (filter dropdown, actions dropdown)
- Table with `.table`, `.table-hover`, `.table-responsive`
- Card wrapper
- Manual pagination
- Form control (search input)
- Multiple buttons
- Badge for user roles
- 6 Bootstrap Icons

**Complexity:** 🔴 High (Table restructure is complex)  
**Estimated Time:** 8-12 hours  
**Dependencies:** Should be done after app.component for confidence

**Critical Items:**
- NgbDropdown → MatMenu (2 instances)
- Table → MatTable + MatSort + MatPaginator
- Badges → MatChips

---

#### user-detail.component (Form & Modal)
**Bootstrap Usage:**
- NgbModal service (user details modal)
- Card container
- Form with multiple inputs (text, email, tel)
- Select dropdown (timezone)
- Switch toggle (alarm suppression)
- Multiple buttons
- Alert box
- Badges for status
- 7 Bootstrap Icons

**Complexity:** 🔴 High (Modal refactor is complex)  
**Estimated Time:** 6-8 hours  
**Dependencies:** Should be done after user-list

**Critical Items:**
- NgbModal → MatDialog (requires new component)
- Form controls → MatFormField + MatInput
- Select → MatSelect
- Switch → MatSlideToggle

---

### Dependency Tree

```
Phase 1 (Preparation) → Phase 2 (Low Complexity) → Phase 3 (app.component)
                                                            ↓
                                                     Phase 4 (user-list)
                                                            ↓
                                                     Phase 5 (user-detail)
                                                            ↓
                                                     Phase 6 (Cleanup)
```

---

## Migration Strategy

### Core Principles

1. **Incremental Approach**
   - Migrate one component at a time
   - Test thoroughly after each component
   - Keep Bootstrap as fallback during migration

2. **Coexistence Strategy**
   - Both frameworks loaded simultaneously during migration
   - Remove Bootstrap only when 100% complete
   - Allows easy rollback if issues arise

3. **Risk Mitigation**
   - Start with low-complexity components
   - Build team confidence gradually
   - Thorough testing at each step
   - Git commits after each successful migration

4. **Testing-Focused**
   - Manual testing after each component
   - Update unit tests as we go
   - Visual regression checks
   - Accessibility testing

### Migration Order Rationale

**Why this order?**

1. **Phase 2 (Buttons & Icons)** - Quick wins, build confidence, immediate visual impact
2. **Phase 3 (app.component)** - Affects all pages, do early while team is fresh
3. **Phase 4 (user-list)** - Most complex, requires most time and focus
4. **Phase 5 (user-detail)** - Complex but benefits from lessons learned
5. **Phase 6 (Cleanup)** - Remove old dependencies when safe

---

## Detailed Phase Plan

---

## PHASE 1: Preparation & Setup
**Duration:** 0.5-1 hour  
**Complexity:** 🟢 Low  
**Status:** ✅ COMPLETE

### Tasks Completed
- [x] Install Angular Material
- [x] Create SharedMaterialModule
- [x] Create test page
- [x] Create migration documentation
- [x] Verify build succeeds

### Deliverables
- [x] Angular Material 18.2.14 installed
- [x] SharedMaterialModule with 26 modules
- [x] Test page at `/material-test`
- [x] Migration documentation

---

## PHASE 2: Global Components (Quick Wins)
**Duration:** 4-6 hours  
**Complexity:** 🟢 Low  
**Status:** 📋 Ready to Start

### Overview
Replace buttons and icons throughout the application. These are simple, low-risk changes that provide immediate visual feedback and build team confidence.

### 2.1 Icon Migration (2-3 hours)

#### Affected Files
- `app.component.html` (4 icons)
- `user-list.component.html` (6 icons)
- `user-detail.component.html` (7 icons)

#### Icon Mapping Reference

| Bootstrap Icon | Material Icon | Usage |
|----------------|---------------|-------|
| `bi-bell` | `notifications` | Notification bell (app) |
| `bi-list` | `menu` | Menu icon (app) |
| `bi-person-circle` | `account_circle` | User profile (app) |
| `bi-calendar3` | `event` | Calendar (app) |
| `bi-x` | `close` | Clear search (user-list) |
| `bi-search` | `search` | Search button (user-list) |
| `bi-plus-lg` | `add` | Create user (user-list) |
| `bi-pencil` | `edit` | Edit user (user-list) |
| `bi-eye` | `visibility` | View details (user-list) |
| `bi-person-gear` | `manage_accounts` | Assign roles (user-list) |
| `bi-person-x` | `person_remove` | Deactivate (user-list, user-detail) |
| `bi-trash` | `delete` | Delete user (user-list) |
| `bi-x-lg` | `close` | Cancel (user-detail) |
| `bi-check-lg` | `check` | Save (user-detail) |
| `bi-info-circle` | `info` | Info alert (user-detail) |
| `bi-person-check` | `person_add` | Activate (user-detail) |

#### Tasks
- [ ] **Task 2.1.1:** Replace icons in `app.component.html`
  ```html
  <!-- BEFORE -->
  <i class="bi bi-bell me-3"></i>
  
  <!-- AFTER -->
  <mat-icon>notifications</mat-icon>
  ```
  - Import SharedMaterialModule in app.component.ts
  - Replace 4 icons
  - Test: Verify icons display correctly
  - Commit: `refactor(icons): migrate app component icons to Material`

- [ ] **Task 2.1.2:** Replace icons in `user-list.component.html`
  - Import SharedMaterialModule
  - Replace 6 icons
  - Adjust spacing/sizing as needed
  - Test: All icons visible and properly sized
  - Commit: `refactor(icons): migrate user-list icons to Material`

- [ ] **Task 2.1.3:** Replace icons in `user-detail.component.html`
  - Replace 7 icons
  - Test: All icons visible
  - Commit: `refactor(icons): migrate user-detail icons to Material`

#### Acceptance Criteria
- [ ] All 17 Bootstrap Icons replaced with Material Icons
- [ ] Icons display correctly in all components
- [ ] No console errors
- [ ] Visual appearance matches or improves original

---

### 2.2 Button Migration (2-3 hours)

#### Affected Files
- `app.component.html` - None (no buttons)
- `user-list.component.html` - 5 buttons
- `user-detail.component.html` - 5+ buttons

#### Button Mapping Reference

| Bootstrap Class | Material Directive | Usage |
|----------------|-------------------|-------|
| `.btn.btn-primary` | `mat-raised-button color="primary"` | Primary actions |
| `.btn.btn-success` | `mat-raised-button color="accent"` | Create/success |
| `.btn.btn-outline-secondary` | `mat-stroked-button` | Secondary actions |
| `.btn.btn-outline-info` | `mat-stroked-button color="primary"` | Info actions |
| `.btn.btn-outline-danger` | `mat-stroked-button color="warn"` | Danger actions |
| `.btn.btn-sm` | `mat-button` or custom CSS | Small buttons |

#### Tasks

- [ ] **Task 2.2.1:** Update `user-list.component.html` buttons
  ```html
  <!-- BEFORE -->
  <button class="btn btn-primary">
    <i class="bi bi-search me-2"></i>Search
  </button>
  <button class="btn btn-success ms-3">
    <i class="bi bi-plus-lg me-2"></i>Create User
  </button>
  
  <!-- AFTER -->
  <button mat-raised-button color="primary">
    <mat-icon>search</mat-icon>
    Search
  </button>
  <button mat-raised-button color="accent" style="margin-left: 12px;">
    <mat-icon>add</mat-icon>
    Create User
  </button>
  ```
  - Replace search button
  - Replace create user button
  - Replace filter dropdown toggle (will be fully migrated in Phase 4)
  - Replace action dropdown toggles (will be fully migrated in Phase 4)
  - Test: All buttons functional and properly styled
  - Commit: `refactor(buttons): migrate user-list buttons to Material`

- [ ] **Task 2.2.2:** Update `user-detail.component.html` buttons
  - Replace Cancel button
  - Replace View Details button
  - Replace Save button
  - Replace Activate/Deactivate buttons
  - Test: All buttons functional
  - Commit: `refactor(buttons): migrate user-detail buttons to Material`

#### Acceptance Criteria
- [ ] All buttons migrated to Material
- [ ] Color scheme matches intent (primary, accent, warn)
- [ ] Click handlers still work
- [ ] Visual hierarchy maintained
- [ ] No Bootstrap button classes remaining

---

### Phase 2 Completion Checklist
- [ ] All icons migrated (17 total)
- [ ] All buttons migrated (~10 total)
- [ ] SharedMaterialModule imported in all 3 components
- [ ] No console errors
- [ ] Manual testing passed
- [ ] Git commits made
- [ ] Screenshots taken for comparison

**Phase 2 Git Tag:** `migration-phase-2-complete`

---

## PHASE 3: Navigation & Layout (app.component)
**Duration:** 2-3 hours  
**Complexity:** 🟡 Medium  
**Status:** ⏳ Pending Phase 2

### Overview
Migrate the main navigation bar and breadcrumb system. This affects all pages, so it's important to do it early and ensure it works perfectly.

### 3.1 Navbar Migration (1.5-2 hours)

#### Current Structure
```html
<nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom">
  <div class="container-fluid">
    <a class="navbar-brand" [routerLink]="['/']">Logo</a>
    <div class="ms-auto d-flex align-items-center">
      <!-- Icons -->
    </div>
  </div>
</nav>
```

#### Target Structure
```html
<mat-toolbar color="primary">
  <a mat-button [routerLink]="['/']">Logo</a>
  <span class="spacer"></span>
  <button mat-icon-button>
    <mat-icon>notifications</mat-icon>
  </button>
  <button mat-icon-button>
    <mat-icon>menu</mat-icon>
  </button>
  <button mat-icon-button>
    <mat-icon>account_circle</mat-icon>
  </button>
</mat-toolbar>
```

#### Tasks

- [ ] **Task 3.1.1:** Import SharedMaterialModule in `app.component.ts`
  ```typescript
  import { SharedMaterialModule } from './shared-material.module';
  
  @Component({
    imports: [RouterOutlet, RouterLink, CommonModule, SharedMaterialModule],
  })
  ```

- [ ] **Task 3.1.2:** Replace navbar HTML
  - Replace `<nav>` with `<mat-toolbar>`
  - Convert brand link to Material button
  - Convert icons to Material icon buttons
  - Add spacer for right-alignment
  - Test: Navigation works, links functional

- [ ] **Task 3.1.3:** Update styles in `app.component.scss`
  ```scss
  .spacer {
    flex: 1 1 auto;
  }
  
  mat-toolbar {
    position: sticky;
    top: 0;
    z-index: 1000;
  }
  ```

- [ ] **Task 3.1.4:** Test responsive behavior
  - Test on mobile viewport
  - Test on tablet viewport
  - Test on desktop viewport
  - Ensure icons are accessible

#### Acceptance Criteria
- [ ] Navbar displays correctly
- [ ] Logo link works
- [ ] Icons are clickable (even if no functionality yet)
- [ ] Responsive on all screen sizes
- [ ] No visual regressions
- [ ] Commit: `refactor(nav): migrate navbar to Material toolbar`

---

### 3.2 Breadcrumb Migration (0.5-1 hour)

#### Current Structure
```html
<div class="bg-success py-2">
  <div class="container-fluid d-flex justify-content-between align-items-center">
    <nav aria-label="breadcrumb" class="mb-0">
      <ol class="breadcrumb mb-0">
        <li class="breadcrumb-item">
          <a [routerLink]="['/']" class="text-white">Home</a>
        </li>
        <li class="breadcrumb-item active text-white">User Management</li>
      </ol>
    </nav>
    <div class="text-white">
      <i class="bi bi-calendar3 me-2"></i>
      <span>{{ currentDate | date:'d-MMM-yyyy HH:mm' }} CPT</span>
    </div>
  </div>
</div>
```

#### Target Structure
```html
<div class="breadcrumb-header">
  <nav aria-label="breadcrumb" class="breadcrumb-nav">
    <a mat-button [routerLink]="['/']">Home</a>
    <mat-icon>chevron_right</mat-icon>
    <span>User Management</span>
  </nav>
  <div class="date-display">
    <mat-icon>event</mat-icon>
    <span>{{ currentDate | date:'d-MMM-yyyy HH:mm' }} CPT</span>
  </div>
</div>
```

#### Tasks

- [ ] **Task 3.2.1:** Create breadcrumb styles
  ```scss
  .breadcrumb-header {
    background-color: mat.get-color-from-palette($accent, 500);
    padding: 8px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: white;
    
    .breadcrumb-nav {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .date-display {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }
  ```

- [ ] **Task 3.2.2:** Update breadcrumb HTML
  - Replace Bootstrap breadcrumb
  - Use Material buttons for links
  - Use Material icon for separator
  - Use Material icon for calendar
  - Test: Breadcrumb navigation works

#### Acceptance Criteria
- [ ] Breadcrumb displays correctly
- [ ] Home link works
- [ ] Date displays correctly
- [ ] Background color matches theme (or close)
- [ ] Commit: `refactor(nav): migrate breadcrumb to Material`

---

### Phase 3 Completion Checklist
- [ ] Navbar migrated to MatToolbar
- [ ] Breadcrumb migrated to custom Material component
- [ ] All navigation links functional
- [ ] Responsive on all screen sizes
- [ ] No Bootstrap navigation classes remaining
- [ ] Manual testing passed
- [ ] Git commit made

**Phase 3 Git Tag:** `migration-phase-3-complete`

---

## PHASE 4: User List Component
**Duration:** 8-12 hours  
**Complexity:** 🔴 High  
**Status:** ⏳ Pending Phase 3

### Overview
This is the most complex migration. The user-list component contains dropdowns, a table with manual pagination, and multiple interactive elements. Take time with this phase.

### 4.1 Dropdown Migration (2-3 hours)

#### 4.1.1 Filter Dropdown

**Current (lines 7-16):**
```html
<div ngbDropdown class="d-inline-block me-3">
  <button class="btn btn-outline-secondary" id="userFilterDropdown" ngbDropdownToggle>
    All Active Users
  </button>
  <div ngbDropdownMenu aria-labelledby="userFilterDropdown">
    <button ngbDropdownItem>Active Users</button>
    <button ngbDropdownItem>Inactive Users</button>
    <button ngbDropdownItem>All Users</button>
  </div>
</div>
```

**Target:**
```html
<button mat-stroked-button [matMenuTriggerFor]="filterMenu" style="margin-right: 12px;">
  All Active Users
  <mat-icon>arrow_drop_down</mat-icon>
</button>
<mat-menu #filterMenu="matMenu">
  <button mat-menu-item (click)="filterUsers('active')">
    <mat-icon>check_circle</mat-icon>
    <span>Active Users</span>
  </button>
  <button mat-menu-item (click)="filterUsers('inactive')">
    <mat-icon>cancel</mat-icon>
    <span>Inactive Users</span>
  </button>
  <button mat-menu-item (click)="filterUsers('all')">
    <mat-icon>people</mat-icon>
    <span>All Users</span>
  </button>
</mat-menu>
```

**Tasks:**
- [ ] **Task 4.1.1:** Remove NgbDropdownModule import
- [ ] **Task 4.1.2:** Add filter state to component
  ```typescript
  filterLabel = 'All Active Users';
  
  filterUsers(filter: 'active' | 'inactive' | 'all') {
    this.filterLabel = filter === 'active' ? 'Active Users' :
                       filter === 'inactive' ? 'Inactive Users' : 
                       'All Users';
    // Apply filter logic here
  }
  ```
- [ ] **Task 4.1.3:** Replace filter dropdown HTML
- [ ] **Task 4.1.4:** Test dropdown functionality
- [ ] Commit: `refactor(user-list): migrate filter dropdown to MatMenu`

---

#### 4.1.2 Actions Dropdown (Table Rows)

**Current (lines 65-77):**
```html
<div ngbDropdown placement="bottom-end" container="body" class="d-inline-block">
  <button class="btn btn-sm btn-outline-secondary" ngbDropdownToggle>
    Actions
  </button>
  <div ngbDropdownMenu class="shadow">
    <button ngbDropdownItem (click)="viewUserDetails(user.id)">
      <i class="bi bi-pencil me-2"></i>Edit User
    </button>
    <!-- More items -->
  </div>
</div>
```

**Target:**
```html
<button mat-button [matMenuTriggerFor]="actionsMenu">
  Actions
  <mat-icon>arrow_drop_down</mat-icon>
</button>
<mat-menu #actionsMenu="matMenu">
  <button mat-menu-item (click)="editUser(user.id)">
    <mat-icon>edit</mat-icon>
    <span>Edit User</span>
  </button>
  <button mat-menu-item (click)="viewUserDetails(user.id)">
    <mat-icon>visibility</mat-icon>
    <span>View User Details</span>
  </button>
  <button mat-menu-item (click)="assignRoles(user.id)">
    <mat-icon>manage_accounts</mat-icon>
    <span>Assign Roles</span>
  </button>
  <mat-divider></mat-divider>
  <button mat-menu-item (click)="deactivateUser(user.id)">
    <mat-icon color="warn">person_remove</mat-icon>
    <span>Deactivate User</span>
  </button>
  <button mat-menu-item (click)="deleteUser(user.id)">
    <mat-icon color="warn">delete</mat-icon>
    <span>Delete User</span>
  </button>
</mat-menu>
```

**Tasks:**
- [ ] **Task 4.1.5:** Create action methods in component
  ```typescript
  editUser(userId: number) {
    this.router.navigate(['/users', userId]);
  }
  
  assignRoles(userId: number) {
    // TODO: Implement role assignment
    console.log('Assign roles for user:', userId);
  }
  
  deactivateUser(userId: number) {
    // TODO: Implement deactivation
    console.log('Deactivate user:', userId);
  }
  
  deleteUser(userId: number) {
    // TODO: Implement deletion with confirmation
    console.log('Delete user:', userId);
  }
  ```
- [ ] **Task 4.1.6:** Replace actions dropdown HTML
- [ ] **Task 4.1.7:** Test all menu items for each user row
- [ ] Commit: `refactor(user-list): migrate actions dropdown to MatMenu`

---

### 4.2 Table Migration (4-6 hours)

This is the most complex part. The Bootstrap table needs to be completely restructured to use MatTable.

#### Current Structure (lines 36-82)
```html
<div class="table-responsive">
  <table class="table table-hover mb-0">
    <thead class="table-light">
      <tr>
        <th>NAME</th>
        <th>USER ID</th>
        <th>ACCESS</th>
        <th>ACTIONS</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let user of users">
        <td>{{ user.name }}</td>
        <!-- ... -->
      </tr>
    </tbody>
  </table>
</div>
```

#### Target Structure
```html
<div class="table-container">
  <table mat-table [dataSource]="dataSource" matSort class="mat-elevation-z2">
    
    <!-- Name Column -->
    <ng-container matColumnDef="name">
      <th mat-header-cell *matHeaderCellDef mat-sort-header>NAME</th>
      <td mat-cell *matCellDef="let user">
        <div class="user-info">
          <div class="user-avatar">
            {{ user.name.charAt(0) }}
          </div>
          <div class="user-details">
            <div class="user-name">{{ user.name }}</div>
            <div class="user-email">{{ user.email }}</div>
          </div>
        </div>
      </td>
    </ng-container>

    <!-- User ID Column -->
    <ng-container matColumnDef="username">
      <th mat-header-cell *matHeaderCellDef mat-sort-header>USER ID</th>
      <td mat-cell *matCellDef="let user" class="text-uppercase">
        {{ user.username }}
      </td>
    </ng-container>

    <!-- Access Column -->
    <ng-container matColumnDef="role">
      <th mat-header-cell *matHeaderCellDef mat-sort-header>ACCESS</th>
      <td mat-cell *matCellDef="let user">
        <mat-chip>{{ user.role }}</mat-chip>
      </td>
    </ng-container>

    <!-- Actions Column -->
    <ng-container matColumnDef="actions">
      <th mat-header-cell *matHeaderCellDef class="actions-column">ACTIONS</th>
      <td mat-cell *matCellDef="let user" class="actions-column">
        <!-- Actions menu here -->
      </td>
    </ng-container>

    <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
    <tr mat-row *matRowDef="let row; columns: displayedColumns;" 
        class="user-row"></tr>
  </table>

  <mat-paginator 
    [pageSizeOptions]="[5, 10, 25, 50]"
    [pageSize]="10"
    showFirstLastButtons>
  </mat-paginator>
</div>
```

#### Tasks

- [ ] **Task 4.2.1:** Update component TypeScript
  ```typescript
  import { MatTableDataSource } from '@angular/material/table';
  import { MatPaginator } from '@angular/material/paginator';
  import { MatSort } from '@angular/material/sort';
  import { ViewChild, AfterViewInit } from '@angular/core';

  export class UserListComponent implements AfterViewInit {
    displayedColumns: string[] = ['name', 'username', 'role', 'actions'];
    dataSource: MatTableDataSource<User>;
    
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    @ViewChild(MatSort) sort!: MatSort;

    constructor(private router: Router) {
      this.dataSource = new MatTableDataSource(this.users);
    }

    ngAfterViewInit() {
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    }

    applyFilter(event: Event) {
      const filterValue = (event.target as HTMLInputElement).value;
      this.dataSource.filter = filterValue.trim().toLowerCase();
    }
  }
  ```

- [ ] **Task 4.2.2:** Replace table HTML structure
  - Create column definitions for each column
  - Add mat-sort-header to sortable columns
  - Preserve user avatar and details styling
  - Move actions dropdown into actions column
  - Add header and row templates

- [ ] **Task 4.2.3:** Add table styles to `user-list.component.scss`
  ```scss
  .table-container {
    overflow: auto;
    
    table {
      width: 100%;
    }
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: #f5f5f5;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
  }

  .user-details {
    display: flex;
    flex-direction: column;
  }

  .user-name {
    font-weight: 500;
  }

  .user-email {
    font-size: 0.875rem;
    color: #666;
  }

  .actions-column {
    text-align: right;
    padding-right: 24px;
  }

  .user-row {
    cursor: pointer;
    
    &:hover {
      background-color: #f5f5f5;
    }
  }

  mat-paginator {
    border-top: 1px solid rgba(0, 0, 0, 0.12);
  }
  ```

- [ ] **Task 4.2.4:** Test table functionality
  - Test sorting on each column
  - Test pagination (change page size, navigate pages)
  - Test row hover effects
  - Test actions menu on multiple rows

- [ ] **Task 4.2.5:** Remove old pagination HTML (lines 85-104)

- [ ] Commit: `refactor(user-list): migrate table to MatTable with sorting and pagination`

---

### 4.3 Search Input Migration (1 hour)

**Current (lines 18-26):**
```html
<div class="input-group me-3" style="width: 250px;">
  <input type="text" class="form-control" placeholder="Search">
  <button class="btn btn-outline-secondary" type="button">
    <i class="bi bi-x"></i>
  </button>
</div>
<button class="btn btn-primary">
  <i class="bi bi-search me-2"></i>Search
</button>
```

**Target:**
```html
<mat-form-field appearance="outline" class="search-field">
  <mat-label>Search Users</mat-label>
  <input matInput 
         (keyup)="applyFilter($event)" 
         placeholder="Search by name, email, or ID"
         #searchInput>
  <mat-icon matPrefix>search</mat-icon>
  <button mat-icon-button matSuffix 
          *ngIf="searchInput.value" 
          (click)="searchInput.value=''; applyFilter($event)">
    <mat-icon>close</mat-icon>
  </button>
</mat-form-field>
```

**Tasks:**
- [ ] **Task 4.3.1:** Replace search input HTML
- [ ] **Task 4.3.2:** Connect to dataSource filter (already implemented in 4.2.1)
- [ ] **Task 4.3.3:** Test search functionality
  - Type in search box
  - Verify table filters in real-time
  - Test clear button
- [ ] Commit: `refactor(user-list): migrate search input to Material form field`

---

### 4.4 Card & Layout Migration (1 hour)

**Current:**
```html
<div class="card shadow-sm">
  <div class="table-responsive">
    <!-- Table -->
  </div>
  <div class="card-footer bg-white">
    <!-- Pagination -->
  </div>
</div>
```

**Target:**
```html
<mat-card class="user-table-card">
  <mat-card-content>
    <div class="table-container">
      <!-- Table -->
    </div>
  </mat-card-content>
</mat-card>
```

**Tasks:**
- [ ] **Task 4.4.1:** Replace card wrapper with MatCard
- [ ] **Task 4.4.2:** Remove card-footer (pagination now inside table container)
- [ ] **Task 4.4.3:** Update styles
- [ ] Commit: `refactor(user-list): migrate card to MatCard`

---

### 4.5 Badge Migration (0.5 hour)

**Current (line 62):**
```html
<span class="badge bg-light text-dark">{{ user.role }}</span>
```

**Target:**
```html
<mat-chip>{{ user.role }}</mat-chip>
```

**Tasks:**
- [ ] **Task 4.5.1:** Replace badge with mat-chip in role column (already done in 4.2.2)
- [ ] **Task 4.5.2:** Adjust chip styling if needed
- [ ] Test: Chips display correctly for all users

---

### Phase 4 Completion Checklist
- [ ] Filter dropdown migrated to MatMenu
- [ ] Actions dropdown migrated to MatMenu
- [ ] Table migrated to MatTable
- [ ] Sorting functional on all columns
- [ ] Pagination working
- [ ] Search/filter working in real-time
- [ ] Search input migrated to MatFormField
- [ ] Card migrated to MatCard
- [ ] Badges migrated to MatChips
- [ ] All NgbDropdown imports removed
- [ ] All Bootstrap table classes removed
- [ ] No console errors
- [ ] Comprehensive testing completed

**Phase 4 Git Tag:** `migration-phase-4-complete`

---

## PHASE 5: User Detail Component
**Duration:** 6-8 hours  
**Complexity:** 🔴 High  
**Status:** ⏳ Pending Phase 4

### Overview
Migrate the user detail form and modal. The modal migration requires creating a separate dialog component, which is the most complex architectural change.

### 5.1 Modal Migration (3-4 hours)

This requires creating a new dialog component since Material dialogs must be separate components.

#### Tasks

- [ ] **Task 5.1.1:** Create new dialog component
  ```bash
  ng generate component user-detail/user-info-dialog --skip-tests
  ```

- [ ] **Task 5.1.2:** Create `user-info-dialog.component.ts`
  ```typescript
  import { Component, Inject } from '@angular/core';
  import { CommonModule } from '@angular/common';
  import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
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
    imports: [CommonModule, SharedMaterialModule],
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
  ```

- [ ] **Task 5.1.3:** Create `user-info-dialog.component.html`
  ```html
  <h2 mat-dialog-title>User Information</h2>
  
  <mat-dialog-content>
    <div class="user-info-grid">
      <div class="info-section">
        <h3>Basic Information</h3>
        <div class="info-item">
          <span class="label">Full Name:</span>
          <span class="value">{{ user.firstName }} {{ user.lastName }}</span>
        </div>
        <div class="info-item">
          <span class="label">Email:</span>
          <span class="value">{{ user.email }}</span>
        </div>
        <div class="info-item">
          <span class="label">Phone:</span>
          <span class="value">{{ user.phone || 'N/A' }}</span>
        </div>
        <div class="info-item">
          <span class="label">Status:</span>
          <mat-chip [color]="user.status === 'Active' ? 'accent' : ''" 
                    [selected]="user.status === 'Active'">
            {{ user.status }}
          </mat-chip>
        </div>
      </div>

      <div class="info-section">
        <h3>Account Details</h3>
        <div class="info-item">
          <span class="label">User ID:</span>
          <span class="value">{{ user.id }}</span>
        </div>
        <div class="info-item">
          <span class="label">Time Zone:</span>
          <span class="value">{{ user.timeZone }}</span>
        </div>
        <div class="info-item">
          <span class="label">Alarm Suppression:</span>
          <mat-chip [color]="user.isPowerEnergyAlarmSuppressed ? 'warn' : ''" 
                    [selected]="user.isPowerEnergyAlarmSuppressed">
            {{ user.isPowerEnergyAlarmSuppressed ? 'Enabled' : 'Disabled' }}
          </mat-chip>
        </div>
        <div class="info-item">
          <span class="label">Last Login:</span>
          <span class="value">Just now</span>
        </div>
      </div>
    </div>

    <mat-card class="info-banner">
      <mat-card-content>
        <div class="banner-content">
          <mat-icon>info</mat-icon>
          <span>This is a read-only view of the user's information. 
                To make changes, please use the form below.</span>
        </div>
      </mat-card-content>
    </mat-card>
  </mat-dialog-content>

  <mat-dialog-actions align="end">
    <button mat-button (click)="onClose()">Close</button>
  </mat-dialog-actions>
  ```

- [ ] **Task 5.1.4:** Create `user-info-dialog.component.scss`
  ```scss
  .user-info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin-bottom: 24px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  .info-section {
    h3 {
      color: #666;
      font-size: 14px;
      font-weight: 500;
      margin-bottom: 16px;
      text-transform: uppercase;
    }
  }

  .info-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;

    .label {
      font-weight: 500;
      color: #333;
    }

    .value {
      color: #666;
    }
  }

  .info-banner {
    background-color: #e3f2fd;
    
    .banner-content {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      color: #0277bd;

      mat-icon {
        flex-shrink: 0;
      }
    }
  }
  ```

- [ ] **Task 5.1.5:** Update `user-detail.component.ts` to use MatDialog
  ```typescript
  import { MatDialog } from '@angular/material/dialog';
  import { UserInfoDialogComponent } from './user-info-dialog/user-info-dialog.component';
  
  // Remove NgbModal import
  // import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog  // Changed from modalService: NgbModal
  ) {}

  openUserDetailsModal(): void {
    const dialogRef = this.dialog.open(UserInfoDialogComponent, {
      width: '800px',
      data: this.user
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed');
    });
  }
  ```

- [ ] **Task 5.1.6:** Update button in `user-detail.component.html`
  ```html
  <!-- BEFORE -->
  <button class="btn btn-outline-info me-2" 
          (click)="openUserDetailsModal(userDetailsModal)">
    <i class="bi bi-info-circle me-1"></i> View Details
  </button>

  <!-- AFTER -->
  <button mat-stroked-button color="primary" 
          (click)="openUserDetailsModal()"
          style="margin-right: 8px;">
    <mat-icon>info</mat-icon>
    View Details
  </button>
  ```

- [ ] **Task 5.1.7:** Remove old ng-template modal from HTML (lines 18-59)

- [ ] **Task 5.1.8:** Test modal
  - Click "View Details" button
  - Verify modal opens
  - Verify user data displays correctly
  - Test close button
  - Test clicking outside modal (should close)
  - Test ESC key (should close)

- [ ] Commit: `refactor(user-detail): migrate modal to Material dialog`

---

### 5.2 Form Controls Migration (2-3 hours)

#### Tasks

- [ ] **Task 5.2.1:** Migrate text inputs
  ```html
  <!-- BEFORE -->
  <div class="row mb-3">
    <div class="col-md-6">
      <label for="firstName" class="form-label">First Name</label>
      <input type="text" class="form-control" id="firstName" 
             [(ngModel)]="user.firstName" name="firstName" required>
    </div>
    <div class="col-md-6">
      <label for="lastName" class="form-label">Last Name</label>
      <input type="text" class="form-control" id="lastName" 
             [(ngModel)]="user.lastName" name="lastName" required>
    </div>
  </div>

  <!-- AFTER -->
  <div class="form-row">
    <mat-form-field appearance="outline">
      <mat-label>First Name</mat-label>
      <input matInput [(ngModel)]="user.firstName" 
             name="firstName" required>
      <mat-error *ngIf="firstName.hasError('required')">
        First name is required
      </mat-error>
    </mat-form-field>

    <mat-form-field appearance="outline">
      <mat-label>Last Name</mat-label>
      <input matInput [(ngModel)]="user.lastName" 
             name="lastName" required>
      <mat-error *ngIf="lastName.hasError('required')">
        Last name is required
      </mat-error>
    </mat-form-field>
  </div>
  ```

- [ ] **Task 5.2.2:** Import FormsModule
  ```typescript
  import { FormsModule } from '@angular/forms';
  
  @Component({
    imports: [CommonModule, FormsModule, RouterLink, SharedMaterialModule],
  })
  ```

- [ ] **Task 5.2.3:** Replace all text/email/tel inputs
  - First Name & Last Name (lines 73-82)
  - Email & Phone (lines 84-93)
  - User ID (disabled, lines 67-71)

- [ ] **Task 5.2.4:** Migrate select dropdown
  ```html
  <!-- BEFORE -->
  <div class="col-md-6">
    <label for="timeZone" class="form-label">Time Zone</label>
    <select class="form-select" id="timeZone" 
            [(ngModel)]="user.timeZone" name="timeZone" required>
      <option *ngFor="let tz of timeZones" [value]="tz">{{ tz }}</option>
    </select>
  </div>

  <!-- AFTER -->
  <mat-form-field appearance="outline">
    <mat-label>Time Zone</mat-label>
    <mat-select [(ngModel)]="user.timeZone" name="timeZone" required>
      <mat-option *ngFor="let tz of timeZones" [value]="tz">
        {{ tz }}
      </mat-option>
    </mat-select>
  </mat-form-field>
  ```

- [ ] **Task 5.2.5:** Migrate toggle switch
  ```html
  <!-- BEFORE -->
  <div class="form-check form-switch mb-4">
    <input class="form-check-input" type="checkbox" id="alarmSuppression"
           [(ngModel)]="user.isPowerEnergyAlarmSuppressed" 
           name="isPowerEnergyAlarmSuppressed">
    <label class="form-check-label" for="alarmSuppression">
      Power/Energy Module Alarm Suppression
    </label>
  </div>

  <!-- AFTER -->
  <div class="toggle-section">
    <mat-slide-toggle 
      [(ngModel)]="user.isPowerEnergyAlarmSuppressed"
      name="isPowerEnergyAlarmSuppressed"
      color="primary">
      Power/Energy Module Alarm Suppression
    </mat-slide-toggle>
  </div>
  ```

- [ ] **Task 5.2.6:** Add form styles to `user-detail.component.scss`
  ```scss
  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 16px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  mat-form-field {
    width: 100%;
  }

  .toggle-section {
    margin-bottom: 24px;
  }
  ```

- [ ] **Task 5.2.7:** Test all form controls
  - Type in all inputs
  - Select timezone
  - Toggle switch
  - Verify all values bind correctly
  - Test required validation

- [ ] Commit: `refactor(user-detail): migrate form controls to Material`

---

### 5.3 Card & Layout Migration (0.5 hour)

**Tasks:**
- [ ] **Task 5.3.1:** Replace card HTML
  ```html
  <!-- BEFORE -->
  <div class="card shadow-sm">
    <div class="card-body p-4">
      <h4 class="card-title mb-4">Edit User</h4>
      <!-- Form -->
    </div>
  </div>

  <!-- AFTER -->
  <mat-card>
    <mat-card-header>
      <mat-card-title>Edit User</mat-card-title>
    </mat-card-header>
    <mat-card-content>
      <!-- Form -->
    </mat-card-content>
  </mat-card>
  ```

- [ ] **Task 5.3.2:** Test card display
- [ ] Commit: `refactor(user-detail): migrate card to MatCard`

---

### 5.4 Status Section Migration (0.5 hour)

**Current (lines 114-135):**
```html
<div class="border-top pt-3 mt-4">
  <div class="d-flex justify-content-between align-items-center">
    <div>
      <h6 class="mb-1">User Status</h6>
      <span class="badge" [ngClass]="user.status === 'Active' ? 'bg-success' : 'bg-secondary'">
        {{ user.status }}
      </span>
    </div>
    <div>
      <button class="btn btn-outline-danger btn-sm" *ngIf="user.status === 'Active'"
              (click)="user.status = 'Inactive'">
        <i class="bi bi-person-x me-1"></i> Deactivate User
      </button>
      <button class="btn btn-outline-success btn-sm" *ngIf="user.status === 'Inactive'"
              (click)="user.status = 'Active'">
        <i class="bi bi-person-check me-1"></i> Activate User
      </button>
    </div>
  </div>
</div>
```

**Target:**
```html
<mat-divider></mat-divider>

<div class="status-section">
  <div class="status-info">
    <h3>User Status</h3>
    <mat-chip [color]="user.status === 'Active' ? 'accent' : ''" 
              [selected]="user.status === 'Active'">
      {{ user.status }}
    </mat-chip>
  </div>
  <div class="status-actions">
    <button mat-stroked-button color="warn" 
            *ngIf="user.status === 'Active'"
            (click)="user.status = 'Inactive'">
      <mat-icon>person_remove</mat-icon>
      Deactivate User
    </button>
    <button mat-stroked-button color="accent" 
            *ngIf="user.status === 'Inactive'"
            (click)="user.status = 'Active'">
      <mat-icon>person_add</mat-icon>
      Activate User
    </button>
  </div>
</div>
```

**Tasks:**
- [ ] **Task 5.4.1:** Replace status section HTML
- [ ] **Task 5.4.2:** Add status section styles
  ```scss
  .status-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 24px;
    padding-top: 24px;

    .status-info {
      h3 {
        font-size: 16px;
        font-weight: 500;
        margin-bottom: 8px;
      }
    }
  }
  ```
- [ ] Commit: `refactor(user-detail): migrate status section`

---

### Phase 5 Completion Checklist
- [ ] Modal migrated to MatDialog with separate component
- [ ] All form inputs migrated to MatFormField
- [ ] Select dropdown migrated to MatSelect
- [ ] Toggle switch migrated to MatSlideToggle
- [ ] Card migrated to MatCard
- [ ] Status section migrated
- [ ] All badges migrated to MatChips
- [ ] NgbModal removed from imports
- [ ] All Bootstrap form classes removed
- [ ] Form validation working
- [ ] Modal opens and closes correctly
- [ ] All form values bind correctly
- [ ] Comprehensive testing completed

**Phase 5 Git Tag:** `migration-phase-5-complete`

---

## PHASE 6: Cleanup & Optimization
**Duration:** 2-3 hours  
**Complexity:** 🟢 Low  
**Status:** ⏳ Pending Phase 5

### Overview
Remove Bootstrap and ng-bootstrap completely, optimize imports, and polish the final product.

### 6.1 Remove Bootstrap Dependencies (1 hour)

#### Tasks

- [ ] **Task 6.1.1:** Remove Bootstrap CSS from `angular.json`
  ```json
  // BEFORE
  "styles": [
    "@angular/material/prebuilt-themes/azure-blue.css",
    "node_modules/bootstrap/dist/css/bootstrap.min.css",  // REMOVE THIS
    "src/styles.scss"
  ]

  // AFTER
  "styles": [
    "@angular/material/prebuilt-themes/azure-blue.css",
    "src/styles.scss"
  ]
  ```

- [ ] **Task 6.1.2:** Uninstall Bootstrap packages
  ```bash
  npm uninstall bootstrap @ng-bootstrap/ng-bootstrap
  ```

- [ ] **Task 6.1.3:** Remove any remaining Bootstrap imports
  - Search codebase for `@ng-bootstrap`
  - Search codebase for `bootstrap`
  - Remove any lingering imports

- [ ] **Task 6.1.4:** Clean up package.json
  - Verify bootstrap and ng-bootstrap are removed from dependencies
  - Run `npm install` to update lock file

- [ ] Commit: `chore: remove Bootstrap and ng-bootstrap dependencies`

---

### 6.2 Search for Remaining Bootstrap Classes (0.5 hour)

#### Tasks

- [ ] **Task 6.2.1:** Search for Bootstrap utility classes
  ```bash
  # Search for common Bootstrap patterns
  grep -r "class=\".*\(btn\|form-control\|badge\|card\|navbar\)" src/
  grep -r "className.*\(btn\|form-control\)" src/
  grep -r "ngClass.*bg-" src/
  ```

- [ ] **Task 6.2.2:** Replace or remove any found classes
  - Document what was found
  - Replace with Material equivalent or custom CSS
  - Test affected components

- [ ] Commit: `refactor: remove remaining Bootstrap classes`

---

### 6.3 Optimize Material Imports (0.5 hour)

#### Tasks

- [ ] **Task 6.3.1:** Review SharedMaterialModule usage
  - Check which modules are actually used
  - Consider splitting into feature modules if bundle size is a concern

- [ ] **Task 6.3.2:** Add comments to SharedMaterialModule
  ```typescript
  // Used by: app.component, user-list.component, user-detail.component
  MatToolbarModule,
  
  // Used by: user-list.component (dropdowns)
  MatMenuModule,
  
  // Used by: user-list.component (main table)
  MatTableModule,
  MatSortModule,
  MatPaginatorModule,
  
  // etc...
  ```

- [ ] **Task 6.3.3:** Document any unused modules
  - Note modules that were included but not yet used
  - Keep them for future features or remove

---

### 6.4 Style Cleanup & Polish (1 hour)

#### Tasks

- [ ] **Task 6.4.1:** Create global Material utilities in `styles.scss`
  ```scss
  // Custom utilities to replace Bootstrap
  .mb-0 { margin-bottom: 0; }
  .mb-1 { margin-bottom: 4px; }
  .mb-2 { margin-bottom: 8px; }
  .mb-3 { margin-bottom: 12px; }
  .mb-4 { margin-bottom: 16px; }
  
  .me-1 { margin-inline-end: 4px; }
  .me-2 { margin-inline-end: 8px; }
  .me-3 { margin-inline-end: 12px; }
  
  .d-flex { display: flex; }
  .align-items-center { align-items: center; }
  .justify-content-between { justify-content: space-between; }
  
  .text-uppercase { text-transform: uppercase; }
  ```

- [ ] **Task 6.4.2:** Review and standardize spacing
  - Ensure consistent spacing across components
  - Use Material's 8px grid system
  - Replace any hardcoded pixels with theme variables

- [ ] **Task 6.4.3:** Test responsive design
  - Test all components on mobile (< 768px)
  - Test on tablet (768px - 1024px)
  - Test on desktop (> 1024px)
  - Fix any layout issues

- [ ] **Task 6.4.4:** Polish animations
  - Verify Material animations are smooth
  - Check table sorting animation
  - Check menu open/close animations
  - Check modal open/close animations

- [ ] Commit: `style: polish and optimize Material styles`

---

### 6.5 Final Testing (0.5-1 hour)

#### Tasks

- [ ] **Task 6.5.1:** Functional testing checklist
  - [ ] Navigation bar works
  - [ ] Breadcrumb navigation works
  - [ ] User list loads correctly
  - [ ] Filter dropdown works
  - [ ] Table sorting works on all columns
  - [ ] Table pagination works
  - [ ] Search/filter works in real-time
  - [ ] Actions dropdown works for all users
  - [ ] Edit user navigation works
  - [ ] User detail form loads
  - [ ] View Details modal opens and closes
  - [ ] All form inputs editable
  - [ ] Timezone select works
  - [ ] Alarm toggle works
  - [ ] Save button works (navigation back)
  - [ ] Cancel button works (navigation back)
  - [ ] Activate/Deactivate buttons work

- [ ] **Task 6.5.2:** Visual testing checklist
  - [ ] All icons display correctly
  - [ ] All buttons styled correctly
  - [ ] All form fields styled correctly
  - [ ] Tables look good
  - [ ] Cards have appropriate elevation
  - [ ] Colors match theme
  - [ ] Spacing is consistent
  - [ ] Responsive on all screen sizes

- [ ] **Task 6.5.3:** Browser testing
  - [ ] Chrome
  - [ ] Firefox
  - [ ] Safari (if Mac available)
  - [ ] Edge

- [ ] **Task 6.5.4:** Console check
  - [ ] No errors in console
  - [ ] No warnings in console
  - [ ] No Material warnings

---

### 6.6 Build & Performance Check (0.5 hour)

#### Tasks

- [ ] **Task 6.6.1:** Run production build
  ```bash
  npm run build
  ```

- [ ] **Task 6.6.2:** Check bundle sizes
  - Compare to pre-migration build
  - Document size changes
  - Target: Similar or smaller bundle size

- [ ] **Task 6.6.3:** Run Lighthouse audit
  - Check performance score
  - Check accessibility score
  - Check best practices score
  - Address any issues

- [ ] Commit: `chore: final build and performance verification`

---

### Phase 6 Completion Checklist
- [ ] Bootstrap and ng-bootstrap uninstalled
- [ ] No Bootstrap classes remaining in code
- [ ] SharedMaterialModule optimized and documented
- [ ] Global styles cleaned up
- [ ] All functional tests passing
- [ ] All visual tests passing
- [ ] Cross-browser testing completed
- [ ] No console errors or warnings
- [ ] Production build successful
- [ ] Bundle size acceptable
- [ ] Lighthouse scores good

**Phase 6 Git Tag:** `migration-complete`

---

## Component Migration Details

### File-by-File Checklist

#### app.component.ts/html/scss
- [ ] SharedMaterialModule imported
- [ ] Navbar migrated to MatToolbar
- [ ] Breadcrumb migrated
- [ ] Icons migrated to Material
- [ ] No Bootstrap classes remaining
- [ ] Styles updated
- [ ] Tests passing

#### user-list.component.ts/html/scss
- [ ] SharedMaterialModule imported
- [ ] NgbDropdownModule removed
- [ ] Filter dropdown migrated to MatMenu
- [ ] Actions dropdown migrated to MatMenu
- [ ] Table migrated to MatTable
- [ ] MatSort implemented
- [ ] MatPaginator implemented
- [ ] Search migrated to MatFormField
- [ ] Card migrated to MatCard
- [ ] Badges migrated to MatChips
- [ ] Icons migrated
- [ ] Buttons migrated
- [ ] No Bootstrap classes remaining
- [ ] Styles updated
- [ ] Tests passing

#### user-detail.component.ts/html/scss
- [ ] SharedMaterialModule imported
- [ ] NgbModal removed
- [ ] UserInfoDialogComponent created
- [ ] Modal migrated to MatDialog
- [ ] Text inputs migrated to MatFormField
- [ ] Select migrated to MatSelect
- [ ] Toggle migrated to MatSlideToggle
- [ ] Card migrated to MatCard
- [ ] Badges migrated to MatChips
- [ ] Icons migrated
- [ ] Buttons migrated
- [ ] No Bootstrap classes remaining
- [ ] Styles updated
- [ ] Tests passing

#### user-info-dialog component (NEW)
- [ ] Component created
- [ ] Template created
- [ ] Styles created
- [ ] Dialog displays user info correctly
- [ ] Close functionality works
- [ ] Tests created

---

## Testing Strategy

### Manual Testing Phases

#### After Phase 2 (Icons & Buttons)
- [ ] All icons display correctly
- [ ] All buttons are clickable
- [ ] Button styles match intent
- [ ] No visual regressions

#### After Phase 3 (Navigation)
- [ ] Navigation bar displays correctly
- [ ] Logo link works
- [ ] Breadcrumb displays correctly
- [ ] Breadcrumb navigation works
- [ ] Date displays correctly
- [ ] Responsive on all screen sizes

#### After Phase 4 (User List)
- [ ] User list loads
- [ ] Filter dropdown works
- [ ] Actions dropdown works for each user
- [ ] Table displays correctly
- [ ] Sorting works on all columns
- [ ] Pagination works
- [ ] Search filters in real-time
- [ ] Search clear button works
- [ ] Row hover effects work
- [ ] Click on user navigates to detail

#### After Phase 5 (User Detail)
- [ ] User detail loads
- [ ] View Details modal opens
- [ ] Modal displays correct data
- [ ] Modal closes correctly
- [ ] All form inputs editable
- [ ] Timezone select works
- [ ] Alarm toggle works
- [ ] Save navigates back
- [ ] Cancel navigates back
- [ ] Activate/Deactivate buttons work

#### After Phase 6 (Cleanup)
- [ ] Complete end-to-end flow works
- [ ] No Bootstrap artifacts visible
- [ ] Performance is acceptable
- [ ] No console errors

---

### Automated Testing

#### Unit Tests
- [ ] Update unit tests for app.component
- [ ] Update unit tests for user-list.component
- [ ] Update unit tests for user-detail.component
- [ ] Create unit tests for user-info-dialog.component
- [ ] All tests passing

#### E2E Tests (if applicable)
- [ ] Update E2E tests for navigation flow
- [ ] Update E2E tests for user list interactions
- [ ] Update E2E tests for user detail form
- [ ] All E2E tests passing

---

### Visual Regression Testing

#### Screenshots to Capture
- [ ] Homepage/User list - desktop
- [ ] Homepage/User list - tablet
- [ ] Homepage/User list - mobile
- [ ] User detail form - desktop
- [ ] User detail form - tablet
- [ ] User detail form - mobile
- [ ] User info modal - desktop
- [ ] Filter dropdown open
- [ ] Actions dropdown open

#### Comparison
- [ ] Compare before/after screenshots
- [ ] Document intentional changes
- [ ] Fix unintentional regressions

---

## Risk Management

### High Risk Items

#### 1. Table Migration Complexity
**Risk:** MatTable structure is significantly different from Bootstrap tables  
**Mitigation:**
- Reference test page examples
- Follow mapping documentation closely
- Test sorting and pagination thoroughly
- Allow extra time (4-6 hours)

**Rollback:** Revert to Bootstrap table if critical issues found

#### 2. Modal Architecture Change
**Risk:** Requires creating new component, different data passing pattern  
**Mitigation:**
- Create and test dialog component independently first
- Test with sample data before connecting to real data
- Ensure dialog can be closed multiple ways (button, outside click, ESC)

**Rollback:** Keep ng-template version in git history for reference

#### 3. Breaking Changes During Migration
**Risk:** Users may encounter broken features during migration  
**Mitigation:**
- Migrate during low-traffic period if possible
- Use feature flags if available
- Commit frequently for easy rollback
- Test thoroughly after each phase

**Rollback:** Git tags at each phase allow easy rollback

---

### Medium Risk Items

#### 4. Form Validation Behavior
**Risk:** Material form fields may behave differently  
**Mitigation:**
- Test all validation scenarios
- Ensure error messages display correctly
- Test required fields
- Test form submission

#### 5. Responsive Design
**Risk:** Material components may not be as responsive as Bootstrap by default  
**Mitigation:**
- Test on multiple screen sizes throughout
- Use CSS Grid for responsive layouts
- Leverage Material's responsive utilities

#### 6. Bundle Size Increase
**Risk:** Material may increase bundle size  
**Mitigation:**
- Monitor build size after each phase
- Use SharedMaterialModule efficiently
- Consider lazy loading if needed
- Compare production builds before/after

---

### Low Risk Items

#### 7. Icon Name Mapping
**Risk:** Forgetting to update icon names  
**Mitigation:**
- Use reference table from Phase 2
- Search for all `bi-` classes
- Visual review after migration

#### 8. Color Scheme Differences
**Risk:** Material theme colors may not match Bootstrap colors exactly  
**Mitigation:**
- Document color mapping
- Customize Material theme if needed
- Accept some color differences as improvement

---

## Timeline & Milestones

### Estimated Schedule

#### Week 1: Quick Wins & Navigation
- **Day 1 (4 hours):** Phase 2 - Icons & Buttons
  - Morning: Icon migration
  - Afternoon: Button migration
  - Deliverable: All icons and buttons migrated

- **Day 2 (3 hours):** Phase 3 - Navigation & Layout
  - Morning: Navbar migration
  - Afternoon: Breadcrumb migration, testing
  - Deliverable: Navigation fully migrated

#### Week 2: Complex Components
- **Day 3 (4 hours):** Phase 4 Part 1 - Dropdowns
  - Morning: Filter dropdown
  - Afternoon: Actions dropdown
  - Deliverable: Both dropdowns migrated

- **Day 4 (4 hours):** Phase 4 Part 2 - Table setup
  - Morning: Table structure and columns
  - Afternoon: Sorting implementation
  - Deliverable: Basic table working

- **Day 5 (4 hours):** Phase 4 Part 3 - Table completion
  - Morning: Pagination and search
  - Afternoon: Card, badges, testing
  - Deliverable: User list complete

#### Week 3: User Detail & Cleanup
- **Day 6 (4 hours):** Phase 5 Part 1 - Modal
  - Morning: Create dialog component
  - Afternoon: Integrate dialog, testing
  - Deliverable: Modal working

- **Day 7 (3 hours):** Phase 5 Part 2 - Forms
  - Morning: Form inputs migration
  - Afternoon: Testing
  - Deliverable: User detail complete

- **Day 8 (3 hours):** Phase 6 - Cleanup
  - Morning: Remove Bootstrap, cleanup
  - Afternoon: Final testing, polish
  - Deliverable: Migration complete

---

### Milestone Schedule

| Milestone | Target Date | Duration | Status |
|-----------|-------------|----------|--------|
| Phase 1 - Setup | Day 0 | 1 hour | ✅ Complete |
| Phase 2 - Icons & Buttons | Day 1 | 4 hours | 📋 Ready |
| Phase 3 - Navigation | Day 2 | 3 hours | ⏳ Pending |
| Phase 4 - User List | Days 3-5 | 12 hours | ⏳ Pending |
| Phase 5 - User Detail | Days 6-7 | 7 hours | ⏳ Pending |
| Phase 6 - Cleanup | Day 8 | 3 hours | ⏳ Pending |
| **Total** | **8 days** | **30 hours** | |

---

### Daily Time Allocation

For a typical 4-hour daily allocation:
- **3 hours:** Active migration work
- **0.5 hours:** Testing
- **0.5 hours:** Documentation & commits

For concentrated migration (8-hour days):
- **6 hours:** Active migration work
- **1 hour:** Testing
- **1 hour:** Documentation, commits, breaks

---

## Success Criteria

### Technical Success Criteria

- [ ] ✅ Zero Bootstrap/ng-bootstrap imports in codebase
- [ ] ✅ All Bootstrap CSS classes removed
- [ ] ✅ All ng-bootstrap components replaced
- [ ] ✅ No console errors or warnings
- [ ] ✅ All unit tests passing
- [ ] ✅ Build succeeds without errors
- [ ] ✅ Bundle size within acceptable range (< 10% increase)
- [ ] ✅ TypeScript compilation clean
- [ ] ✅ Linter passes with no errors

---

### Functional Success Criteria

- [ ] ✅ All features work identically or better
- [ ] ✅ Navigation functional
- [ ] ✅ User list displays correctly
- [ ] ✅ Table sorting works
- [ ] ✅ Table pagination works
- [ ] ✅ Search/filter works
- [ ] ✅ Dropdowns work
- [ ] ✅ Forms work and validate correctly
- [ ] ✅ Modal opens and closes correctly
- [ ] ✅ All buttons functional
- [ ] ✅ All links navigate correctly

---

### User Experience Success Criteria

- [ ] ✅ Visual design matches or improves original
- [ ] ✅ Interactions feel smooth and responsive
- [ ] ✅ Mobile experience is good
- [ ] ✅ Accessibility maintained or improved
- [ ] ✅ No jarring visual differences
- [ ] ✅ Loading states are appropriate
- [ ] ✅ Error messages are clear
- [ ] ✅ Consistent theming throughout

---

### Performance Success Criteria

- [ ] ✅ Initial load time acceptable (< 3s on 3G)
- [ ] ✅ Table renders quickly (< 1s for 100 rows)
- [ ] ✅ Interactions feel instant (< 100ms)
- [ ] ✅ Lighthouse performance score > 80
- [ ] ✅ No memory leaks
- [ ] ✅ Smooth animations (60fps)

---

## Rollback Plan

### When to Rollback

Consider rollback if:
- Critical functionality is broken and can't be fixed quickly
- Performance degradation is severe
- Major bugs discovered after deployment
- Timeline is at risk and partial migration isn't viable

---

### Rollback Procedure

#### Phase-Level Rollback

1. **Identify the phase to rollback**
   ```bash
   git tag  # See all phase tags
   ```

2. **Checkout the previous phase**
   ```bash
   # Example: Rollback Phase 4
   git checkout migration-phase-3-complete
   ```

3. **Create a rollback branch**
   ```bash
   git checkout -b rollback-from-phase-4
   ```

4. **Reinstall dependencies if needed**
   ```bash
   npm install
   ```

5. **Test the rolled-back version**

6. **Decide: Fix forward or stay rolled back**

---

#### Complete Rollback to Pre-Migration

1. **Checkout the pre-migration commit**
   ```bash
   git log --grep="Bootstrap"  # Find pre-migration commit
   git checkout <commit-hash>
   ```

2. **Create rollback branch**
   ```bash
   git checkout -b pre-migration-rollback
   ```

3. **Reinstall Bootstrap**
   ```bash
   npm install bootstrap @ng-bootstrap/ng-bootstrap
   ```

4. **Restore angular.json if needed**

5. **Test thoroughly**

---

### Rollback Communication

If rollback is necessary:

1. **Document why**
   - What broke?
   - What was the impact?
   - What's the plan going forward?

2. **Update team**
   - Notify stakeholders
   - Update project management tools
   - Schedule post-mortem if needed

3. **Learn and adjust**
   - Update risk assessment
   - Adjust timeline if re-attempting
   - Identify what can be improved

---

## Post-Migration Tasks

### Immediate (Day 8-9)

- [ ] **Task 7.1:** Update project README
  - Document Material usage
  - Update setup instructions
  - Remove Bootstrap references

- [ ] **Task 7.2:** Update developer documentation
  - Document SharedMaterialModule
  - Add component examples
  - Update style guide

- [ ] **Task 7.3:** Team knowledge transfer
  - Walk through changes with team
  - Answer questions
  - Share lessons learned

- [ ] **Task 7.4:** Update CI/CD if needed
  - Ensure builds pass
  - Update any build scripts
  - Verify deployment process

---

### Short-term (Week 4)

- [ ] **Task 7.5:** Monitor production
  - Watch for bugs
  - Monitor performance
  - Collect user feedback

- [ ] **Task 7.6:** Address feedback
  - Fix any issues found
  - Make small improvements
  - Polish rough edges

- [ ] **Task 7.7:** Update tests
  - Add more test coverage if needed
  - Update test documentation
  - Ensure CI is stable

---

### Long-term (Month 2+)

- [ ] **Task 7.8:** Optimize bundle size
  - Consider code splitting
  - Lazy load routes if applicable
  - Tree-shake unused modules

- [ ] **Task 7.9:** Enhance with Material features
  - Add date pickers if needed
  - Add autocomplete where useful
  - Leverage Material animations

- [ ] **Task 7.10:** Custom theming
  - Create custom Material theme
  - Match brand colors exactly
  - Add dark mode support

- [ ] **Task 7.11:** Accessibility audit
  - Run comprehensive a11y testing
  - Fix any issues found
  - Add ARIA labels where missing

---

## Documentation & Communication

### Git Commit Strategy

Use conventional commits:
```
refactor(component-name): brief description

Detailed description of what changed and why.

- Specific change 1
- Specific change 2

Migration phase: X
```

Examples:
```
refactor(icons): migrate all Bootstrap Icons to Material Icons

Replaced 17 Bootstrap Icons with Material equivalents across
app, user-list, and user-detail components.

Migration phase: 2
```

```
refactor(user-list): migrate table to MatTable with sorting

Completely restructured user list table to use Angular Material
table component with built-in sorting and pagination.

- Added MatTableDataSource
- Implemented column-based definitions
- Added MatSort for sortable columns
- Integrated MatPaginator
- Connected search filter to dataSource

Migration phase: 4
```

---

### Progress Tracking

Update progress document daily:

```markdown
# Migration Progress

## Current Status: Phase 4 - User List Component

### Completed:
- Phase 1: Setup ✅
- Phase 2: Icons & Buttons ✅
- Phase 3: Navigation ✅
- Phase 4.1: Dropdowns ✅
- Phase 4.2: Table ⏳ In Progress (60% complete)

### Today's Work (Dec 17):
- Completed table column definitions
- Implemented sorting
- Started pagination integration

### Blockers:
None

### Tomorrow's Plan:
- Complete pagination
- Implement search filter
- Test table thoroughly
```

---

### Stakeholder Updates

Send brief weekly updates:

**Subject: Bootstrap → Material Migration - Week 1 Update**

Hi team,

Quick update on the Material migration:

✅ Completed:
- Phase 1: Setup
- Phase 2: Icons & Buttons
- Phase 3: Navigation

⏳ In Progress:
- Phase 4: User List Component

📊 Progress: 40% complete (12 hours of 30 hours)

🎯 On track for completion by [target date]

❓ Questions or concerns? Let me know!

---

## Appendix

### A. Material Component Quick Reference

| Need | Material Component | Module |
|------|-------------------|---------|
| Button | `<button mat-raised-button>` | MatButtonModule |
| Icon | `<mat-icon>name</mat-icon>` | MatIconModule |
| Form Input | `<mat-form-field><input matInput>` | MatFormFieldModule, MatInputModule |
| Select | `<mat-select>` | MatSelectModule |
| Checkbox | `<mat-checkbox>` | MatCheckboxModule |
| Toggle | `<mat-slide-toggle>` | MatSlideToggleModule |
| Menu/Dropdown | `<mat-menu>` | MatMenuModule |
| Table | `<table mat-table>` | MatTableModule |
| Pagination | `<mat-paginator>` | MatPaginatorModule |
| Sorting | `matSort` | MatSortModule |
| Card | `<mat-card>` | MatCardModule |
| Modal/Dialog | `MatDialog` service | MatDialogModule |
| Chips/Badges | `<mat-chip>` | MatChipsModule |
| Toolbar | `<mat-toolbar>` | MatToolbarModule |
| Divider | `<mat-divider>` | MatDividerModule |

---

### B. Bootstrap to Material Class Mapping

| Bootstrap | Material | Notes |
|-----------|----------|-------|
| `.btn` | `mat-button` | Flat button |
| `.btn-primary` | `mat-raised-button color="primary"` | Raised primary |
| `.btn-success` | `mat-raised-button color="accent"` | Map to accent |
| `.btn-danger` | `mat-raised-button color="warn"` | Warning color |
| `.btn-outline-*` | `mat-stroked-button` | Outlined |
| `.form-control` | `<input matInput>` | Inside mat-form-field |
| `.form-select` | `<mat-select>` | Separate component |
| `.form-switch` | `<mat-slide-toggle>` | Toggle component |
| `.badge` | `<mat-chip>` | Chip component |
| `.card` | `<mat-card>` | Card component |
| `.table` | `<table mat-table>` | Table component |
| `.pagination` | `<mat-paginator>` | Paginator component |
| `.navbar` | `<mat-toolbar>` | Toolbar component |

---

### C. Common Material Patterns

#### Form with Validation
```typescript
<form>
  <mat-form-field appearance="outline">
    <mat-label>Email</mat-label>
    <input matInput [formControl]="emailControl" required email>
    <mat-error *ngIf="emailControl.hasError('required')">
      Email is required
    </mat-error>
    <mat-error *ngIf="emailControl.hasError('email')">
      Please enter a valid email
    </mat-error>
  </mat-form-field>
</form>
```

#### Menu with Icons
```html
<button mat-button [matMenuTriggerFor]="menu">Menu</button>
<mat-menu #menu="matMenu">
  <button mat-menu-item>
    <mat-icon>edit</mat-icon>
    <span>Edit</span>
  </button>
  <button mat-menu-item>
    <mat-icon>delete</mat-icon>
    <span>Delete</span>
  </button>
</mat-menu>
```

#### Dialog Opening
```typescript
openDialog(): void {
  const dialogRef = this.dialog.open(MyDialogComponent, {
    width: '600px',
    data: { name: 'John' }
  });

  dialogRef.afterClosed().subscribe(result => {
    console.log('Dialog closed:', result);
  });
}
```

---

### D. Useful Commands

```bash
# Start dev server (remember Node 20!)
nvm use 20
npm start

# Build for production
npm run build

# Run tests
npm test

# Search for Bootstrap classes
grep -r "class=\".*btn" src/
grep -r "ngbDropdown" src/
grep -r "NgbModal" src/

# Check bundle size
npm run build -- --stats-json
npx webpack-bundle-analyzer dist/ai-test/stats.json

# Check for unused modules
npx depcheck
```

---

### E. Resources

- **Project Docs:**
  - `bootstrap-components-inventory.md` - What we're migrating from
  - `bootstrap-to-material-mapping.md` - How to migrate each component
  - `shared-material-module-guide.md` - How to use Material modules
  - `MATERIAL-SETUP-SUMMARY.md` - Setup details
  - `QUICK-START.md` - Quick reference

- **External:**
  - [Angular Material Docs](https://material.angular.io/)
  - [Material Design Guidelines](https://m3.material.io/)
  - [Material Icons](https://fonts.google.com/icons)
  - [Angular Material GitHub](https://github.com/angular/components)

---

## Summary

This migration plan provides a comprehensive, step-by-step approach to migrating from Bootstrap to Angular Material. The plan is:

- ✅ **Detailed** - Every task broken down with specific code examples
- ✅ **Phased** - Incremental approach from simple to complex
- ✅ **Tested** - Testing checkpoints after each phase
- ✅ **Safe** - Git tags and rollback procedures at each phase
- ✅ **Realistic** - 30-40 hour estimate based on actual component analysis
- ✅ **Complete** - Covers all components, testing, cleanup, and documentation

**Status:** Ready to begin  
**Next Step:** Start Phase 2 - Icon Migration

---

*Migration Plan Created: December 16, 2025*  
*Last Updated: December 16, 2025*  
*Version: 1.0*
