# Bootstrap to Angular Material Migration Plan

## Project Overview
- **Current State**: Bootstrap 5.3.2 + ng-bootstrap 17.0.0
- **Target State**: Angular Material 18.2.14
- **Migration Strategy**: Phased approach with minimal downtime

## Phase 1: Foundation Setup ✅
- [x] Add Angular Material to project
- [x] Create SharedMaterialModule
- [x] Create component mapping documentation

## Phase 2: Component Migration (Priority Order)

### 2.1 High Priority - Core Components
**Timeline: 1-2 days**

#### ng-bootstrap Dropdown → Material Menu
**Files to modify:**
- `src/app/user-list/user-list.component.html`
- `src/app/user-list/user-list.component.ts`

**Changes:**
```typescript
// Remove: NgbDropdownModule
// Add: SharedMaterialModule
```

```html
<!-- Replace ngbDropdown with mat-menu -->
<button mat-button [matMenuTriggerFor]="filterMenu">All Active Users</button>
<mat-menu #filterMenu="matMenu">
  <button mat-menu-item>Active Users</button>
  <button mat-menu-item>Inactive Users</button>
  <button mat-menu-item>All Users</button>
</mat-menu>
```

#### ng-bootstrap Modal → Material Dialog
**Files to modify:**
- `src/app/user-detail/user-detail.component.html`
- `src/app/user-detail/user-detail.component.ts`
- Create: `src/app/user-detail/user-details-dialog.component.ts`

**Changes:**
```typescript
// Replace NgbModal with MatDialog
// Create separate dialog component
// Update service calls
```

### 2.2 Medium Priority - Form Components
**Timeline: 2-3 days**

#### Bootstrap Forms → Material Forms
**Files to modify:**
- `src/app/user-detail/user-detail.component.html`

**Components to replace:**
- `.form-control` → `mat-form-field` + `matInput`
- `.form-select` → `mat-select`
- `.form-check` → `mat-checkbox`
- `.form-switch` → `mat-slide-toggle`

### 2.3 Medium Priority - Layout Components
**Timeline: 1-2 days**

#### Bootstrap Cards → Material Cards
**Files to modify:**
- `src/app/user-list/user-list.component.html`
- `src/app/user-detail/user-detail.component.html`

#### Bootstrap Tables → Material Tables
**Files to modify:**
- `src/app/user-list/user-list.component.html`
- `src/app/user-list/user-list.component.ts`

**Changes:**
- Replace `<table>` with `<mat-table>`
- Add `MatTableDataSource`
- Implement `mat-paginator`

### 2.4 Low Priority - UI Elements
**Timeline: 1 day**

#### Bootstrap Buttons → Material Buttons
**Files to modify:**
- All component templates

#### Bootstrap Badges → Material Chips
**Files to modify:**
- `src/app/user-list/user-list.component.html`

## Phase 3: Navigation & Layout
**Timeline: 1-2 days**

### 3.1 Navigation Bar
**Files to modify:**
- `src/app/app.component.html`

**Replace with:**
- `mat-toolbar`
- `mat-icon` (replace Bootstrap Icons)

### 3.2 Breadcrumb
**Files to modify:**
- `src/app/app.component.html`

**Custom implementation or third-party solution needed**

## Phase 4: Styling & Theming
**Timeline: 2-3 days**

### 4.1 Remove Bootstrap Dependencies
**Files to modify:**
- `package.json`
- `angular.json`
- `src/styles.scss`

### 4.2 Implement Material Theming
**Files to modify:**
- `src/styles.scss`
- Create: `src/themes/custom-theme.scss`

### 4.3 Custom CSS Migration
**Replace Bootstrap utility classes:**
- Flexbox utilities → Angular Flex Layout or CSS Grid
- Spacing utilities → Custom CSS or CDK Layout
- Color utilities → Material theme colors

## Phase 5: Testing & Cleanup
**Timeline: 1-2 days**

### 5.1 Component Testing
- Test all migrated components
- Verify responsive behavior
- Check accessibility compliance

### 5.2 Cleanup
- Remove unused Bootstrap/ng-bootstrap imports
- Remove unused CSS classes
- Update documentation

## Implementation Checklist

### Pre-Migration
- [ ] Backup current codebase
- [ ] Create feature branch
- [ ] Set up testing environment

### Phase 2 Tasks
- [ ] Migrate user filter dropdown
- [ ] Migrate actions dropdown
- [ ] Create user details dialog component
- [ ] Migrate modal functionality
- [ ] Replace form inputs
- [ ] Replace form selects
- [ ] Replace checkboxes/switches

### Phase 3 Tasks
- [ ] Replace navigation bar
- [ ] Implement breadcrumb solution
- [ ] Update routing if needed

### Phase 4 Tasks
- [ ] Remove Bootstrap from package.json
- [ ] Remove Bootstrap from angular.json
- [ ] Create Material theme
- [ ] Replace utility classes
- [ ] Update global styles

### Phase 5 Tasks
- [ ] Run full test suite
- [ ] Perform visual regression testing
- [ ] Update component documentation
- [ ] Remove unused dependencies

## Risk Assessment

### High Risk
- **Modal Migration**: Requires component restructuring
- **Table Migration**: Complex data binding changes
- **Styling Consistency**: Visual differences between frameworks

### Medium Risk
- **Form Validation**: Different validation patterns
- **Responsive Behavior**: Layout differences
- **Icon Migration**: Bootstrap Icons → Material Icons

### Low Risk
- **Button Migration**: Direct replacements available
- **Card Migration**: Similar component structure

## Rollback Plan

### Quick Rollback (if needed during Phase 2-3)
1. Revert to previous git commit
2. Restore Bootstrap imports
3. Re-enable ng-bootstrap modules

### Partial Rollback (if needed during Phase 4-5)
1. Keep Angular Material components
2. Re-add Bootstrap for styling
3. Gradually remove Bootstrap dependencies

## Success Criteria

### Functional Requirements
- [ ] All existing functionality preserved
- [ ] No breaking changes to user experience
- [ ] Performance maintained or improved

### Technical Requirements
- [ ] Zero Bootstrap dependencies
- [ ] Material Design compliance
- [ ] Accessibility standards met
- [ ] Mobile responsiveness maintained

### Quality Requirements
- [ ] Code coverage maintained
- [ ] No console errors
- [ ] Bundle size optimized

## Timeline Summary
- **Phase 1**: ✅ Complete
- **Phase 2**: 5-7 days
- **Phase 3**: 1-2 days  
- **Phase 4**: 2-3 days
- **Phase 5**: 1-2 days

**Total Estimated Time**: 9-14 days

## Resources Needed
- Angular Material documentation
- Material Design guidelines
- Testing environment
- Code review process

---
*Migration plan created based on bootstrap-components-inventory.md and ng-bootstrap-to-angular-material-mapping.md*