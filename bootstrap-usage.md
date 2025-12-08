# ng-bootstrap and Bootstrap Usage Inventory

## 1. ng-bootstrap components/directives in use

### a) `NgbDropdownModule` + dropdown directives

**File:** `src/app/user-list/user-list.component.ts`

- Imported module:
  - `NgbDropdownModule` from `@ng-bootstrap/ng-bootstrap`.

**File:** `src/app/user-list/user-list.component.html`

- Dropdown container: `ngbDropdown`
  - `<div ngbDropdown class="d-inline-block me-3">`
  - `<div ngbDropdown placement="bottom-end" container="body" class="d-inline-block">`

- Toggle button: `ngbDropdownToggle`
  - `<button class="btn btn-outline-secondary" id="userFilterDropdown" ngbDropdownToggle>`
  - `<button class="btn btn-sm btn-outline-secondary" ngbDropdownToggle>`

- Menu container: `ngbDropdownMenu`
  - `<div ngbDropdownMenu aria-labelledby="userFilterDropdown">`
  - `<div ngbDropdownMenu class="shadow">`

- Menu items: `ngbDropdownItem`
  - `<button ngbDropdownItem>Active Users</button>`
  - `<button ngbDropdownItem>Inactive Users</button>`
  - `<button ngbDropdownItem>All Users</button>`
  - `<button ngbDropdownItem (click)="viewUserDetails(user.id)">...`
  - `<button ngbDropdownItem class="text-danger">...`

So: ng-bootstrap dropdowns are used for the filter and actions menus.

### b) `NgbModal`

**File:** `src/app/user-detail/user-detail.component.ts`

- Service imported:
  - `NgbModal` from `@ng-bootstrap/ng-bootstrap`.

- Used in constructor:
  - `private modalService: NgbModal`

- Method:
  - `openUserDetailsModal(content: any) { this.modalService.open(content, { size: 'lg' }); }`

**File:** `src/app/user-detail/user-detail.component.html`

- Modal content is provided via an Angular template:
  - `<ng-template #userDetailsModal let-modal> ... </ng-template>`
- That template is passed to `openUserDetailsModal(userDetailsModal)` from the "View Details" button.

So: ng-bootstrap modal is used, driven by `NgbModal` with a template ref.

## 2. Native Bootstrap components/classes used

Below are Bootstrap components as expressed via CSS classes/markup (no Angular wrappers).

### Layout & grid

- `container-fluid`, `row`, `col-md-6`
- Spacing helpers: `p-4`, `mb-4`, `mb-3`, `mb-0`, `pt-3`, `mt-4`, `me-1`, `me-2`, `me-3`, `ms-3`
- Flex utilities: `d-flex`, `justify-content-between`, `align-items-center`, `d-inline-block`
- Text utilities: `text-muted`, `text-uppercase`, `small`, `fw-normal`, `fw-medium`, `fw-semibold`, `text-end`, `text-dark`

### Buttons

**`user-list.component.html`**

- `.btn`, `.btn-outline-secondary`
- `.btn-primary`
- `.btn-success`
- `.btn-sm`, `.btn-outline-secondary` (for dropdown Actions)
- Placed inside input group: `input-group`

**`user-detail.component.html`**

- `.btn btn-outline-secondary` (Cancel, Close)
- `.btn btn-outline-info`
- `.btn btn-primary`
- `.btn-close`
- `.btn-outline-danger btn-sm`, `.btn-outline-success btn-sm` (status actions)

### Cards

**`user-list.component.html`**

- `.card shadow-sm` (wrapper around the user table)
- `.card-footer bg-white d-flex justify-content-between align-items-center`

**`user-detail.component.html`**

- `.card shadow-sm`
- `.card-body p-4`
- `.card-title mb-4`

### Tables

**`user-list.component.html`**

- `.table`, `.table-hover`, `.table-light`, `.table-responsive`, `.mb-0`

### Badges

**`user-list.component.html`**

- `.badge bg-light text-dark` (role)

**`user-detail.component.html`**

- Status badge inside modal:
  - Conditional: `'badge bg-success'` / `'badge bg-danger'`
- Alarm suppression:
  - `.badge` plus conditional `'bg-warning'` or `'bg-secondary'`
- User status section:
  - `.badge` plus conditional `'bg-success'` / `'bg-secondary'`

### Alerts

**`user-detail.component.html`**

- `.alert alert-info` for the info message in the modal.

### Forms

**`user-detail.component.html`**

- `.form-label`, `.form-control`, `.form-select`
- `.form-check`, `.form-check-input`, `.form-check-label`, `.form-check.form-switch`

### Input group

**`user-list.component.html`**

- `.input-group`, `.form-control` for the search field with clear button.

### Pagination

**`user-list.component.html`**

- `.pagination pagination-sm mb-0`
- `.page-item`, `.page-link`, `.active`, `.disabled`

There’s also `.pagination` styling referenced in `src/app/user-list/user-list.component.scss`.

## 3. Summary

- ng-bootstrap in use:
  - Dropdowns: `ngbDropdown`, `ngbDropdownToggle`, `ngbDropdownMenu`, `ngbDropdownItem` (with `NgbDropdownModule`).
  - Modal: `NgbModal` service with a template-driven modal (`<ng-template #userDetailsModal>`).
- Native Bootstrap components/classes:
  - Layout/grid (`container-fluid`, `row`, `col-*`, flex utilities, spacing)
  - Cards, tables, badges, alerts, forms, input groups, buttons, pagination
  - All used via plain Bootstrap classes on HTML elements, not ng-bootstrap wrappers.
