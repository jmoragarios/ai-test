# Bootstrap to Angular Material Migration Plan

## Phase 1: Setup and Preparation ✅
- [x] Install Angular Material
- [x] Create SharedMaterialModule
- [x] Create component mapping documentation

## Phase 2: Component Migration

### Step 1: App Component (app.component.html)
**Priority: High - Core navigation**

**Changes needed:**
- Replace `navbar` with `<mat-toolbar>`
- Replace Bootstrap buttons with Material buttons
- Replace Bootstrap icons with Material icons
- Update breadcrumb styling (custom implementation)

**Files to modify:**
- `src/app/app.component.html`
- `src/app/app.component.ts` (import SharedMaterialModule)

### Step 2: User List Component (user-list.component.html)
**Priority: High - Main functionality**

**Changes needed:**
- Replace `ngbDropdown` with `<mat-menu>` (2 instances)
- Replace Bootstrap buttons with Material buttons
- Replace `form-control` with `<mat-form-field><input matInput>`
- Replace `card` with `<mat-card>`
- Replace `table` with `<mat-table>` and data source
- Replace `pagination` with `<mat-paginator>`
- Replace `badge` with `<mat-chip>` or custom styling

**Files to modify:**
- `src/app/user-list/user-list.component.html`
- `src/app/user-list/user-list.component.ts`

### Step 3: User Detail Component (user-detail.component.html)
**Priority: Medium - Detail view**

**Changes needed:**
- Create separate dialog component for modal
- Replace `NgbModal` with `MatDialog`
- Replace form controls with Material form fields
- Replace `form-switch` with `<mat-slide-toggle>`
- Replace buttons with Material buttons
- Replace `card` with `<mat-card>`

**Files to modify:**
- `src/app/user-detail/user-detail.component.html`
- `src/app/user-detail/user-detail.component.ts`
- Create new: `src/app/user-detail/user-details-dialog.component.ts`
- Create new: `src/app/user-detail/user-details-dialog.component.html`

## Phase 3: Styling and Theme

### Step 4: Update Global Styles
- Remove Bootstrap CSS from `angular.json`
- Configure Material theme colors to match current design
- Add custom CSS for components without Material equivalents

**Files to modify:**
- `angular.json`
- `src/styles.scss`

### Step 5: Icon Migration
- Replace Bootstrap Icons with Material Icons
- Configure custom icon set if needed

## Phase 4: Testing and Cleanup

### Step 6: Component Integration
- Import SharedMaterialModule in all components
- Remove ng-bootstrap imports
- Test all functionality

### Step 7: Final Cleanup
- Remove Bootstrap and ng-bootstrap dependencies
- Update package.json
- Remove unused imports

## Detailed Migration Steps

### 1. App Component Migration
```typescript
// Add to imports
import { SharedMaterialModule } from './shared/shared-material.module';
```

### 2. User List Dropdowns
```html
<!-- Replace ngbDropdown -->
<button mat-button [matMenuTriggerFor]="filterMenu">All Active Users</button>
<mat-menu #filterMenu="matMenu">
  <button mat-menu-item>Active Users</button>
  <button mat-menu-item>Inactive Users</button>
</mat-menu>
```

### 3. User Detail Modal
Create separate component:
```typescript
// user-details-dialog.component.ts
@Component({
  template: `
    <h2 mat-dialog-title>User Information</h2>
    <mat-dialog-content>...</mat-dialog-content>
    <mat-dialog-actions>...</mat-dialog-actions>
  `
})
export class UserDetailsDialogComponent {}
```

### 4. Form Fields Migration
```html
<!-- Replace Bootstrap form-control -->
<mat-form-field>
  <mat-label>First Name</mat-label>
  <input matInput [(ngModel)]="user.firstName">
</mat-form-field>
```

## Dependencies to Remove
```bash
npm uninstall bootstrap @ng-bootstrap/ng-bootstrap
```

## Testing Checklist
- [ ] Navigation bar functionality
- [ ] Dropdown menus work correctly
- [ ] Modal dialogs open and close
- [ ] Form inputs and validation
- [ ] Table sorting and pagination
- [ ] Responsive design
- [ ] Accessibility compliance

## Rollback Plan
- Keep Bootstrap dependencies until migration is complete
- Test each component individually
- Maintain feature branches for each migration step