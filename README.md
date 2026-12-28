# Campus Lost & Found Management System — Arba Minch University

Phase 1 frontend foundation for the **Arba Minch University (AMU) Campus Lost & Found Management System**, built exclusively with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** (no external frameworks, libraries, or backend code yet).

---

## Project Objectives

- Enable AMU students and staff to report lost belongings and publish found items.
- Provide fast browsing and filtering across campuses and item categories.
- Allow owners to view item details and submit ownership claims.
- Provide an administrative workspace for verifying claims, moderating reports, and managing users.
- Prepare a clean modular structure for Phase 2 integration with **PHP** and **MySQL**.

---

## Folder Structure

| Folder | Purpose |
| :--- | :--- |
| `/` (root) | Public pages, authentication pages, and normal user (student/staff) portal pages. |
| `admin/` | Administrator-only portal pages for system overview, moderation, claim verification, and user management. |
| `assets/css/` | Shared responsive design system and component styles. |
| `assets/js/data/` | Realistic AMU sample dataset used strictly for Phase 1 frontend demonstration. |
| `assets/js/components/` | Shared UI behavior modules (navigation bar, modal dialogs, toast notifications). |
| `assets/js/utils/` | Shared client-side helper functions such as form validation rules. |
| `assets/js/pages/` | Page-specific Vanilla JS controllers wired to their corresponding HTML pages. |
| `assets/images/` | Static image assets, university emblem graphics, and item placeholder illustrations. |

---

## Pages Overview

### Public & Authentication Pages (Root `/`)
1. **`index.html`** — Homepage with system introduction, campus search entry point, quick stats, and recent items preview.
2. **`browse-items.html`** — Full item catalog with keyword search, Lost/Found filters, category filters, campus filters, and sorting.
3. **`item-details.html`** — Detailed view of an individual item plus the ownership claim / found-item contact workflow.
4. **`login.html`** — Login page for students, staff, and administrators.
5. **`register.html`** — Account registration page for university students and staff.

### Normal User Pages (Root `/`)
6. **`dashboard.html`** — Normal user dashboard showing personal report/claim summaries and quick actions.
7. **`report-lost.html`** — Form for reporting a lost belonging on campus.
8. **`report-found.html`** — Form for publishing a found item and recording handover location.
9. **`my-reports.html`** — Table/list of the user's submitted lost and found reports.
10. **`my-claims.html`** — List of ownership claims submitted by the user and their verification status.

### Administrator Pages (`admin/`)
11. **`admin/dashboard.html`** — Administrator overview with system-wide KPIs and pending verification queues.
12. **`admin/manage-reports.html`** — Admin table to review, verify, update status, or remove lost and found reports.
13. **`admin/manage-claims.html`** — Admin claim verification workspace comparing claimant proof against item records.
14. **`admin/manage-users.html`** — Directory for managing registered student, staff, and administrator accounts.

---

## Relative Path Convention (Root vs. `admin/`)

To ensure all links, stylesheets, and scripts work cleanly whether opened from `/` or `/admin/`:

- **Root pages (`*.html`):**
  - Assets use `assets/css/...` and `assets/js/...`
  - Links to admin pages use `admin/dashboard.html`, `admin/manage-reports.html`, etc.
  - `<body data-base-path=".">` lets shared JS scripts resolve root-relative URLs dynamically.
- **Admin pages (`admin/*.html`):**
  - Assets use `../assets/css/...` and `../assets/js/...`
  - Links back to root pages use `../index.html`, `../browse-items.html`, `../dashboard.html`, etc.
  - Links between admin pages use `dashboard.html`, `manage-reports.html`, `manage-claims.html`, `manage-users.html`.
  - `<body data-base-path="..">` lets shared JS scripts resolve root-relative URLs consistently.

---

## Current Status

**Stage:** Phase 1 — Complete static frontend prototype with responsive pages, sample data, client-side validation, search and filter interactions, and accessible UI feedback. No PHP, MySQL, authentication, or database persistence is implemented.
