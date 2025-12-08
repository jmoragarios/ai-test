# ng-bootstrap and Bootstrap Usage Inventory (Compact)

## 1. ng-bootstrap usage inventory

### Dropdowns (`NgbDropdownModule`, `ngbDropdown*`)

| Feature       | Directive / Service                                   | File                                          | Lines (approx) |
|--------------|--------------------------------------------------------|-----------------------------------------------|----------------|
| Filter menu  | `ngbDropdown`, `ngbDropdownToggle`, `ngbDropdownMenu`, `ngbDropdownItem` | `src/app/user-list/user-list.component.html` | 7–15           |
| Actions menu | `ngbDropdown`, `ngbDropdownToggle`, `ngbDropdownMenu`, `ngbDropdownItem` | `src/app/user-list/user-list.component.html` | 65–76          |
| Module       | `NgbDropdownModule` import                            | `src/app/user-list/user-list.component.ts`   | 1–5, 15–20     |

### Modal (`NgbModal`)

| Feature        | Directive / Service                   | File                                            | Lines (approx) |
|---------------|----------------------------------------|-------------------------------------------------|----------------|
| Modal service | `NgbModal` import & injection          | `src/app/user-detail/user-detail.component.ts` | 1–7, 46–50     |
| Open modal    | `openUserDetailsModal` using `open()`  | `src/app/user-detail/user-detail.component.ts` | 52–54          |
| Modal markup  | `<ng-template #userDetailsModal>`      | `src/app/user-detail/user-detail.component.html` | 18–59       |

---

## 2. Native Bootstrap usage inventory

### Layout & grid

| Component | Bootstrap classes (examples)                                    | File                                              | Lines (approx) |
|----------|------------------------------------------------------------------|---------------------------------------------------|----------------|
| Header   | `d-flex justify-content-between align-items-center mb-4`        | `src/app/user-list/user-list.component.html`     | 4–6            |
| Header   | `d-flex justify-content-between align-items-center mb-4`        | `src/app/user-detail/user-detail.component.html` | 2–14           |
| Card body| `card shadow-sm`, `card-body p-4`, `card-title mb-4`            | `src/app/user-detail/user-detail.component.html` | 61–63          |
| Grid     | `row`, `col-md-6`                                               | `src/app/user-detail/user-detail.component.html` | 24–50, 66–102  |

### Buttons

| Purpose              | Classes (examples)                          | File                                              | Lines (approx) |
|----------------------|---------------------------------------------|---------------------------------------------------|----------------|
| Filter dropdown      | `btn btn-outline-secondary`                 | `src/app/user-list/user-list.component.html`     | 8–10           |
| Search & create      | `btn btn-primary`, `btn btn-success`        | `src/app/user-list/user-list.component.html`     | 24–29          |
| Actions dropdown btn | `btn btn-sm btn-outline-secondary`          | `src/app/user-list/user-list.component.html`     | 66–67          |
| Cancel / Save / Info | `btn btn-outline-secondary`, `btn-outline-info`, `btn btn-primary` | `src/app/user-detail/user-detail.component.html` | 5–13 |
| Modal close          | `btn-close`                                 | `src/app/user-detail/user-detail.component.html` | 21–22, 57      |
| Status actions       | `btn btn-outline-danger btn-sm`, `btn btn-outline-success btn-sm` | `src/app/user-detail/user-detail.component.html` | 124–131 |

### Cards

| Usage        | Classes                               | File                                          | Lines (approx) |
|--------------|---------------------------------------|-----------------------------------------------|----------------|
| Users table  | `card shadow-sm`, `card-footer ...`   | `src/app/user-list/user-list.component.html` | 34–36, 85–88   |
| Edit user    | `card shadow-sm`, `card-body p-4`     | `src/app/user-detail/user-detail.component.html` | 61–63, 135–136 |

### Tables

| Component  | Classes                                   | File                                      | Lines (approx) |
|-----------|--------------------------------------------|-------------------------------------------|----------------|
| User list | `table table-hover mb-0`, `table-light`, `table-responsive` | `src/app/user-list/user-list.component.html` | 35–37, 45–81   |

### Badges

| Context                | Classes (conditional where noted)                    | File                                              | Lines (approx) |
|------------------------|------------------------------------------------------|---------------------------------------------------|----------------|
| User role              | `badge bg-light text-dark`                          | `src/app/user-list/user-list.component.html`     | 61–63          |
| Status in modal        | `badge bg-success` / `badge bg-danger` (via `ngClass`) | `src/app/user-detail/user-detail.component.html` | 31–36          |
| Alarm suppression      | `badge`, `bg-warning` / `bg-secondary` (via `n gClass`) | `src/app/user-detail/user-detail.component.html` | 43–46          |
| User status section    | `badge`, `bg-success` / `bg-secondary` (via `ngClass`) | `src/app/user-detail/user-detail.component.html` | 118–121        |

### Alerts

| Purpose     | Classes             | File                                              | Lines (approx) |
|------------|---------------------|---------------------------------------------------|----------------|
| Info notice| `alert alert-info`  | `src/app/user-detail/user-detail.component.html` | 51–53          |

### Forms

| Piece           | Classes                         | File                                              | Lines (approx) |
|-----------------|----------------------------------|---------------------------------------------------|----------------|
| Inputs & labels | `form-label`, `form-control`     | `src/app/user-detail/user-detail.component.html` | 68–92          |
| Select          | `form-select`                    | `src/app/user-detail/user-detail.component.html` | 97–100         |
| Switch          | `form-check form-switch`, `form-check-input`, `form-check-label` | `src/app/user-detail/user-detail.component.html` | 104–109 |

### Input group

| Purpose | Classes                     | File                                      | Lines (approx) |
|---------|-----------------------------|-------------------------------------------|----------------|
| Search  | `input-group`, `form-control`, `btn btn-outline-secondary` | `src/app/user-list/user-list.component.html` | 18–22 |

### Pagination

| Component  | Classes                                 | File                                      | Lines (approx) |
|-----------|------------------------------------------|-------------------------------------------|----------------|
| Pagination| `pagination pagination-sm mb-0`, `page-item`, `page-link`, `active`, `disabled` | `src/app/user-list/user-list.component.html` | 90–102 |