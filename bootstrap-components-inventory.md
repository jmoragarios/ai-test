# Bootstrap & ng-bootstrap Components Inventory

**Project:** ai-test  
**Date:** December 16, 2025  
**Bootstrap Version:** 5.3.2  
**ng-bootstrap Version:** 17.0.0  

---

## Table of Contents
1. [Package Dependencies](#package-dependencies)
2. [ng-bootstrap JavaScript Components](#ng-bootstrap-javascript-components)
3. [Bootstrap CSS Components & Utilities](#bootstrap-css-components--utilities)
4. [Bootstrap Icons](#bootstrap-icons)
5. [Component Usage by File](#component-usage-by-file)

---

## Package Dependencies

```json
"@ng-bootstrap/ng-bootstrap": "^17.0.0"
"bootstrap": "^5.3.2"
```

**Provider Configuration:**
- `provideAnimations()` enabled in `app.config.ts` (required for ng-bootstrap)

---

## ng-bootstrap JavaScript Components

### 1. Dropdown Component (`NgbDropdownModule`)
**Module Import:** `import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'`

**Directives Used:**
- `ngbDropdown` - Main dropdown container
- `ngbDropdownToggle` - Toggle button directive
- `ngbDropdownMenu` - Dropdown menu container
- `ngbDropdownItem` - Individual menu items

**Attributes:**
- `placement="bottom-end"` - Dropdown positioning
- `container="body"` - Append to body for better positioning

**Used in:**
- `src/app/user-list/user-list.component.ts`
- `src/app/user-list/user-list.component.html`

**Usage Examples:**
- User filter dropdown (lines 7-16)
- Actions dropdown in table rows (lines 65-77)

---

### 2. Modal Service (`NgbModal`)
**Service Import:** `import { NgbModal } from '@ng-bootstrap/ng-bootstrap'`

**Methods Used:**
- `.open(content, options)` - Opens modal with configuration
  - `size: 'lg'` - Large modal size option

**Used in:**
- `src/app/user-detail/user-detail.component.ts`
- `src/app/user-detail/user-detail.component.html`

**Usage Examples:**
- User details modal (template reference: `#userDetailsModal`)
- Modal with header, body, and footer structure

---

## Bootstrap CSS Components & Utilities

### Navigation Components

#### Navbar
**Classes:**
- `navbar` - Main navbar container
- `navbar-expand-lg` - Responsive breakpoint
- `navbar-light` - Light theme
- `navbar-brand` - Brand/logo styling

**Used in:** `app.component.html`

#### Breadcrumb
**Classes:**
- `breadcrumb` - Breadcrumb navigation
- `breadcrumb-item` - Individual breadcrumb items

**Used in:** `app.component.html`

---

### Layout & Grid System

#### Container & Grid
**Classes:**
- `container-fluid` - Full-width container
- `row` - Grid row
- `col-md-6` - 6-column width at medium breakpoint

**Used in:** Multiple components

---

### Content Components

#### Cards
**Classes:**
- `card` - Main card container
- `card-body` - Card content area
- `card-title` - Card title styling
- `card-footer` - Card footer area
- `shadow-sm` - Small shadow effect

**Used in:**
- `user-list.component.html` - Table wrapper
- `user-detail.component.html` - Form container

#### Tables
**Classes:**
- `table` - Basic table styling
- `table-hover` - Hover effect on rows
- `table-responsive` - Responsive table wrapper
- `table-light` - Light table header

**Used in:** `user-list.component.html`

#### Pagination
**Classes:**
- `pagination` - Pagination container
- `pagination-sm` - Small pagination size
- `page-item` - Individual page item
- `page-link` - Page link styling

**Used in:** `user-list.component.html`

---

### Forms

#### Form Controls
**Classes:**
- `form-control` - Input field styling
- `form-label` - Label styling
- `form-select` - Select dropdown styling
- `form-check` - Checkbox container
- `form-check-input` - Checkbox input
- `form-check-label` - Checkbox label
- `form-switch` - Toggle switch styling

**Used in:**
- `user-list.component.html` - Search input
- `user-detail.component.html` - User edit form

#### Input Groups
**Classes:**
- `input-group` - Input group container

**Used in:** `user-list.component.html` - Search field with button

---

### Buttons

**Button Classes:**
- `btn` - Base button class
- `btn-primary` - Primary action button
- `btn-success` - Success/create button
- `btn-outline-secondary` - Secondary outline button
- `btn-outline-info` - Info outline button
- `btn-outline-danger` - Danger outline button
- `btn-sm` - Small button size
- `btn-close` - Modal close button

**Used in:** All component templates

---

### Badges & Alerts

#### Badges
**Classes:**
- `badge` - Badge container
- `bg-success` - Success background
- `bg-danger` - Danger background
- `bg-light` - Light background
- `bg-secondary` - Secondary background
- `bg-warning` - Warning background

**Used in:**
- `user-list.component.html` - Role badges
- `user-detail.component.html` - Status badges

#### Alerts
**Classes:**
- `alert` - Alert container
- `alert-info` - Info alert styling

**Used in:** `user-detail.component.html`

---

### Utility Classes

#### Spacing
**Classes:**
- `p-*` - Padding (p-4, p-2)
- `m-*` - Margin (mb-0, mb-3, mb-4, mt-4)
- `me-*` - Margin end/right (me-1, me-2, me-3)
- `ms-*` - Margin start/left (ms-auto, ms-3)
- `py-*` - Padding Y-axis (py-2)

**Used in:** All component templates

#### Display & Flexbox
**Classes:**
- `d-flex` - Display flex
- `d-inline-block` - Inline block display
- `justify-content-between` - Space between items
- `justify-content-center` - Center items
- `align-items-center` - Align items center

**Used in:** All component templates

#### Text Utilities
**Classes:**
- `text-white` - White text color
- `text-muted` - Muted/gray text
- `text-dark` - Dark text
- `text-danger` - Danger/red text
- `text-uppercase` - Uppercase text transform
- `text-end` - Text align end/right
- `text-decoration-none` - Remove text decoration
- `fw-medium` - Medium font weight
- `fw-semibold` - Semibold font weight
- `fw-normal` - Normal font weight
- `small` - Small text size

**Used in:** All component templates

#### Background Colors
**Classes:**
- `bg-white` - White background
- `bg-success` - Green/success background
- `bg-light` - Light gray background
- `bg-danger` - Red/danger background
- `bg-secondary` - Secondary background
- `bg-warning` - Yellow/warning background
- `bg-info` - Blue/info background

**Used in:** All component templates

#### Borders
**Classes:**
- `border-bottom` - Bottom border
- `border-top` - Top border
- `rounded-circle` - Circular border radius

**Used in:**
- `app.component.html` - Navbar border
- `user-list.component.html` - Avatar styling
- `user-detail.component.html` - Section divider

---

## Bootstrap Icons

**Note:** Bootstrap Icons are referenced but not installed as a package dependency. Currently referenced via CDN or assumed to be available.

**Icons Used:**
- `bi-bell` - Notification bell
- `bi-list` - Menu/hamburger icon
- `bi-person-circle` - User profile icon
- `bi-calendar3` - Calendar icon
- `bi-pencil` - Edit icon
- `bi-eye` - View icon
- `bi-person-gear` - User settings icon
- `bi-person-x` - Deactivate user icon
- `bi-trash` - Delete icon
- `bi-x` - Close/clear icon
- `bi-x-lg` - Large close icon
- `bi-search` - Search icon
- `bi-plus-lg` - Large plus/add icon
- `bi-check-lg` - Large check/save icon
- `bi-info-circle` - Info icon
- `bi-person-check` - Activate user icon

**Recommendation:** Add `bootstrap-icons` package or include CDN link in `index.html`

---

## Component Usage by File

### app.component.html
- Navbar (navbar, navbar-expand-lg, navbar-light, navbar-brand)
- Breadcrumb navigation
- Container fluid layout
- Flexbox utilities
- Background colors (bg-white, bg-success)
- Bootstrap icons (bi-bell, bi-list, bi-person-circle, bi-calendar3)

### user-list.component.html
- **ng-bootstrap Dropdown** (filter and actions)
- Card component
- Table (table, table-hover, table-responsive, table-light)
- Badges
- Pagination
- Input groups
- Buttons (btn-primary, btn-success, btn-outline-secondary)
- Bootstrap icons (bi-x, bi-search, bi-plus-lg, bi-pencil, bi-eye, bi-person-gear, bi-person-x, bi-trash)

### user-list.component.ts
- Import: `NgbDropdownModule`

### user-detail.component.html
- **ng-bootstrap Modal** (user details modal)
- Card component
- Form controls (form-control, form-label, form-select)
- Form switch (toggle)
- Buttons (btn-primary, btn-outline-secondary, btn-outline-info, btn-outline-danger)
- Alerts (alert-info)
- Badges
- Grid system (row, col-md-6)
- Bootstrap icons (bi-x-lg, bi-check-lg, bi-info-circle, bi-person-x, bi-person-check)

### user-detail.component.ts
- Import: `NgbModal` service
- Modal usage: `.open()` method with size configuration

---

## Summary Statistics

- **ng-bootstrap Components:** 2 (Dropdown, Modal)
- **Bootstrap CSS Component Categories:** 9 (Navigation, Cards, Tables, Forms, Buttons, Badges, Alerts, Pagination, Layout)
- **Bootstrap Utility Classes:** 50+ (Spacing, Flexbox, Text, Colors, Borders)
- **Bootstrap Icons Referenced:** 17 icons
- **Files Using Bootstrap:** 3 HTML templates
- **Files Using ng-bootstrap:** 2 TypeScript components

---

## Recommendations

1. **Bootstrap Icons:** Consider adding the Bootstrap Icons package or CDN link to `index.html`:
   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
   ```

2. **Bootstrap CSS:** Ensure Bootstrap CSS is imported in `styles.scss` or `angular.json`:
   ```scss
   @import 'bootstrap/scss/bootstrap';
   ```
   Or in `angular.json`:
   ```json
   "styles": [
     "node_modules/bootstrap/dist/css/bootstrap.min.css",
     "src/styles.scss"
   ]
   ```

3. **ng-bootstrap Components Available:** Your project could leverage additional ng-bootstrap components:
   - Accordion
   - Alerts (JavaScript version)
   - Carousel
   - Collapse
   - Datepicker
   - Offcanvas
   - Popover
   - Progress bars
   - Rating
   - Timepicker
   - Toast
   - Tooltip
   - Typeahead

4. **Accessibility:** Consider adding proper ARIA labels to all interactive elements, especially modals and dropdowns.

---

## Notes

- All components are using standalone component architecture (Angular 18+)
- No global Bootstrap module imports; components import only what they need
- Animations are enabled globally via `provideAnimations()` in app.config.ts
- Project follows Bootstrap 5 conventions and class naming
