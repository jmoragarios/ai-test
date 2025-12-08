# Angular Material Migration Plan

## Overview
Migrate the ai-test project from ng-bootstrap and Bootstrap to Angular Material. The project currently has two main components (user-list and user-detail) that use ng-bootstrap dropdowns/modals and extensive Bootstrap CSS classes.

## Current State

### Dependencies
- Angular 18.2
- Bootstrap 5.3.2
- @ng-bootstrap/ng-bootstrap 17.0.0
- Angular Material 18.2.14 (newly installed)

### Components Using ng-bootstrap/Bootstrap
1. **user-list.component** (src/app/user-list/)
   - NgbDropdownModule for filter and actions menus
   - Bootstrap table, cards, buttons, badges, pagination
   - Bootstrap input group for search

2. **user-detail.component** (src/app/user-detail/)
   - NgbModal service for user details modal
   - Bootstrap cards, forms, buttons, badges, alerts
   - Bootstrap form controls (inputs, select, switch)

3. **app.component** (src/app/)
   - Minimal Bootstrap usage (table, badges)

### Shared Module Created
- ✅ SharedMaterialModule created at src/app/shared/shared-material.module.ts
- Contains all necessary Material modules for migration

## Migration Strategy

### Phase 1: Preparation (Low Risk)
1. Create a dialog component for user details modal
2. Create Material-specific styles/utilities if needed
3. Keep Bootstrap and ng-bootstrap installed during migration
4. Test Material components in isolation

### Phase 2: Component Migration (Medium Risk)
Migrate components one at a time, testing after each:

#### 2.1 Migrate user-list.component
- Replace NgbDropdown with MatMenu (filter dropdown)
- Replace NgbDropdown with MatMenu (actions dropdown)
- Replace Bootstrap buttons with Material buttons
- Replace Bootstrap table with Material table
- Replace Bootstrap pagination with MatPaginator
- Replace Bootstrap badges with Material chips
- Replace Bootstrap card with Material card
- Replace input group with Material form field

#### 2.2 Migrate user-detail.component
- Create UserDetailsDialogComponent for modal content
- Replace NgbModal with MatDialog
- Replace Bootstrap card with Material card
- Replace Bootstrap form controls with Material form fields
- Replace Bootstrap select with Material select
- Replace Bootstrap switch with Material slide-toggle
- Replace Bootstrap badges with Material chips
- Replace Bootstrap alert with Material card or snackbar
- Replace Bootstrap buttons with Material buttons

#### 2.3 Migrate app.component (if needed)
- Replace any remaining Bootstrap components
- Update routing and layout as needed

### Phase 3: Styling & Polish (Low Risk)
1. Remove Bootstrap utility classes (d-flex, mb-4, etc.)
2. Add custom CSS for layout using Flexbox/Grid
3. Apply Material theming (Azure/Blue theme already configured)
4. Adjust spacing, colors, typography to match Material Design
5. Test responsive behavior

### Phase 4: Cleanup (Low Risk)
1. Remove ng-bootstrap imports from all components
2. Uninstall @ng-bootstrap/ng-bootstrap
3. Remove Bootstrap CSS from angular.json
4. Remove Bootstrap from package.json
5. Remove Bootstrap imports from styles.scss
6. Clean up unused CSS/SCSS files
7. Run linter and fix any issues
8. Run tests and verify all functionality

## Detailed Migration Steps

### Step 1: Create User Details Dialog Component

**File:** src/app/user-detail/user-details-dialog/user-details-dialog.component.ts

- Extract modal template content from user-detail.component.html
- Create standalone component with MatDialogModule
- Use MAT_DIALOG_DATA for passing user data
- Use MatDialogRef for closing dialog

### Step 2: Migrate user-list.component

**Template changes:**
- Filter dropdown: ngbDropdown → matMenuTriggerFor="filterMenu"
- Actions dropdown: ngbDropdown → matMenuTriggerFor="actionsMenu"
- Buttons: .btn classes → mat-raised-button, mat-stroked-button
- Table: .table → mat-table with column definitions
- Pagination: .pagination → mat-paginator
- Badges: .badge → mat-chip
- Card: .card → mat-card
- Input group: .input-group → mat-form-field with matSuffix

**Component changes:**
- Import SharedMaterialModule
- Remove NgbDropdownModule
- Add MatTableDataSource for table
- Add ViewChild for MatPaginator
- Update viewUserDetails() to work with new structure

**Styling:**
- Replace Bootstrap utility classes with custom CSS
- Use Material elevation classes (mat-elevation-z2, etc.)
- Adjust spacing and layout

### Step 3: Migrate user-detail.component

**Template changes:**
- Move modal template to UserDetailsDialogComponent
- Update "View Details" button to call MatDialog.open()
- Card: .card → mat-card
- Form controls: .form-control → mat-form-field + matInput
- Select: .form-select → mat-select
- Switch: .form-switch → mat-slide-toggle
- Badges: .badge → mat-chip
- Alert: .alert → mat-card with custom styling or MatSnackBar
- Buttons: .btn classes → mat-raised-button, mat-stroked-button, mat-icon-button

**Component changes:**
- Import SharedMaterialModule
- Remove NgbModal, import MatDialog
- Update openUserDetailsModal() to use MatDialog.open()
- Update form structure if needed
- Keep FormsModule for template-driven forms

**Styling:**
- Replace Bootstrap grid (row, col-md-6) with CSS Grid or Flexbox
- Remove Bootstrap utility classes
- Apply Material spacing and typography

### Step 4: Update app.component

**Template changes:**
- Replace any Bootstrap table with Material table (if applicable)
- Replace any Bootstrap badges with Material chips
- Ensure RouterOutlet is present for routing

**Component changes:**
- Import SharedMaterialModule if needed
- Update any hardcoded user list logic

**Styling:**
- Remove any remaining Bootstrap classes
- Apply Material theme colors and spacing

### Step 5: Create UserDetailsDialogComponent

**Location:** src/app/user-detail/user-details-dialog/

**Files to create:**
- user-details-dialog.component.ts
- user-details-dialog.component.html
- user-details-dialog.component.scss

**Content:**
- Extract modal body from user-detail.component.html (lines 23-54)
- Use mat-dialog-title, mat-dialog-content, mat-dialog-actions
- Inject MAT_DIALOG_DATA to receive user data
- Inject MatDialogRef to close dialog
- Replace badges with mat-chip
- Replace alert with styled mat-card

### Step 6: Styling Cleanup

**Files to update:**
- src/styles.scss: Remove Bootstrap imports, keep Material theme
- user-list.component.scss: Remove Bootstrap overrides, add Material styles
- user-detail.component.scss: Remove Bootstrap overrides, add Material styles

**Tasks:**
- Replace d-flex, justify-content-*, align-items-* with custom Flexbox CSS
- Replace mb-*, mt-*, p-*, me-* with custom spacing
- Replace text-muted, fw-*, small with Material typography
- Use Material elevation helpers (mat-elevation-z*)
- Apply theme colors using Material theming mixins if needed

### Step 7: Configuration Cleanup

**angular.json:**
- Remove Bootstrap CSS from styles array (line 35)
- Keep Material theme CSS

**package.json:**
- Remove "bootstrap": "^5.3.2"
- Remove "@ng-bootstrap/ng-bootstrap": "^17.0.0"
- Run: npm uninstall bootstrap @ng-bootstrap/ng-bootstrap

**src/index.html:**
- Remove any Bootstrap CDN links (if any)
- Verify Material Icons font is included

### Step 8: Testing & Validation

**Manual testing:**
- Filter dropdown opens and items are clickable
- Actions dropdown opens for each user row
- User details dialog opens and displays data
- Form inputs, select, and toggle work correctly
- Pagination works (if using real data)
- All buttons navigate/trigger actions correctly
- Responsive behavior on mobile/tablet

**Automated testing:**
- Run: npm test
- Update component specs if needed
- Verify no console errors

**Build testing:**
- Run: npm run build
- Verify no build errors or warnings
- Check bundle size (should be similar or smaller)

## Risk Assessment

### High Risk Areas
- NgbModal → MatDialog migration (requires component refactoring)
- Bootstrap table → Material table (different data structure)
- Form validation (if any custom validation exists)

### Medium Risk Areas
- Dropdown menus (different API and behavior)
- Pagination (needs data source integration)
- Responsive layout (may need custom CSS)

### Low Risk Areas
- Button styling
- Badge/chip replacement
- Card components
- Form controls (inputs, selects)

## Rollback Plan

If issues arise:
1. Keep git commits granular (one component per commit)
2. Bootstrap and ng-bootstrap remain installed until Phase 4
3. Can revert individual component changes
4. Keep backup of original templates in comments or separate files

## Success Criteria

- ✅ All components use Material components (no ng-bootstrap or Bootstrap classes)
- ✅ Application functionality unchanged (all features work)
- ✅ Visual design follows Material Design guidelines
- ✅ No console errors or warnings
- ✅ Build succeeds without errors
- ✅ Tests pass
- ✅ Bootstrap and ng-bootstrap removed from dependencies
- ✅ Code is cleaner and more maintainable

## Timeline Estimate

- Phase 1 (Preparation): 1-2 hours
- Phase 2.1 (user-list): 2-3 hours
- Phase 2.2 (user-detail): 2-3 hours
- Phase 2.3 (app.component): 30 minutes
- Phase 3 (Styling): 1-2 hours
- Phase 4 (Cleanup): 30 minutes
- Testing: 1 hour

**Total: 8-12 hours**

## Next Steps

1. Review and approve this plan
2. Create feature branch: `git checkout -b feature/migrate-to-material`
3. Start with Phase 1: Create UserDetailsDialogComponent
4. Proceed with Phase 2.1: Migrate user-list.component
5. Continue sequentially through remaining phases
6. Test thoroughly after each phase
7. Create pull request for review

## Reference Documents

- `bootstrap-usage-inventory.md` - Detailed inventory of current Bootstrap usage
- `ng-bootstrap-to-angular-material-mapping.md` - Component mapping guide
- `src/app/shared/shared-material.module.ts` - Shared Material module
