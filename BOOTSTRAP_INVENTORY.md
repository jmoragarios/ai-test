# Bootstrap and ng-bootstrap Components Inventory

## Dependencies Installed
- **bootstrap**: v5.3.2
- **@ng-bootstrap/ng-bootstrap**: v17.0.0

## Bootstrap CSS Classes Used

### Layout & Grid
- `container-fluid`, `row`, `col-md-6`
- `d-flex`, `d-inline-block`, `justify-content-between`, `align-items-center`
- `ms-auto`, `me-2`, `me-3`, `mb-0`, `mb-3`, `mb-4`, `mt-4`, `p-4`, `py-2`, `pt-3`

### Navigation
- `navbar`, `navbar-expand-lg`, `navbar-light`, `navbar-brand`, `bg-white`, `border-bottom`
- `breadcrumb`, `breadcrumb-item`

### Buttons
- `btn`, `btn-primary`, `btn-success`, `btn-outline-secondary`, `btn-outline-info`, `btn-outline-danger`, `btn-sm`
- `btn-close`

### Forms
- `form-control`, `form-label`, `form-select`, `input-group`
- `form-check`, `form-check-input`, `form-check-label`, `form-switch`

### Cards & Tables
- `card`, `card-body`, `card-title`, `card-footer`, `shadow-sm`
- `table`, `table-hover`, `table-responsive`, `table-light`

### Badges & Alerts
- `badge`, `bg-success`, `bg-danger`, `bg-warning`, `bg-secondary`, `bg-light`, `bg-info`
- `alert`, `alert-info`

### Pagination
- `pagination`, `pagination-sm`, `page-item`, `page-link`

### Utilities
- `text-white`, `text-muted`, `text-dark`, `text-danger`, `text-uppercase`, `text-end`, `text-decoration-none`
- `fw-medium`, `fw-semibold`, `fw-normal`
- `rounded-circle`, `border-top`

### Bootstrap Icons
- `bi-bell`, `bi-list`, `bi-person-circle`, `bi-calendar3`, `bi-x`, `bi-search`, `bi-plus-lg`
- `bi-pencil`, `bi-eye`, `bi-person-gear`, `bi-person-x`, `bi-trash`, `bi-x-lg`
- `bi-info-circle`, `bi-check-lg`, `bi-person-check`

## ng-bootstrap Components Used

### NgbDropdown
**Locations**: 2 instances in `user-list.component.html`
- User filter dropdown
- Actions dropdown for each user row

**Directives**: `ngbDropdown`, `ngbDropdownToggle`, `ngbDropdownMenu`, `ngbDropdownItem`

**Import**: `NgbDropdownModule` in `user-list.component.ts`

### NgbModal
**Location**: `user-detail.component.html`
- User details modal

**Service**: `NgbModal` injected in `user-detail.component.ts`

**Template**: `ng-template` with `#userDetailsModal`

**Modal Parts**: `modal-header`, `modal-title`, `modal-body`, `modal-footer`

## Configuration
Bootstrap CSS is globally imported in `angular.json`:
```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.scss"
]
```
