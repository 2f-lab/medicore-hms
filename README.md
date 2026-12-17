# MediCore — Hospital Management System (Demo)

A portfolio-quality prototype of an enterprise hospital management SaaS.
All patient, staff, clinical, financial and operational records are **fictional**.
This platform is a **software demonstration** and is **not approved for real clinical use**.

## Stack

- React 18 + Vite 8 + react-router-dom 6 (JSX)
- lucide-react icons
- Hand-written CSS (`src/styles.css`) with design tokens
- In-memory auth and mock data (no backend, no secrets, no paid APIs)

## Run locally

```bash
cd MediCore
npm run dev      # http://127.0.0.1:5174
npm run build    # production build into dist/
npm run preview  # serve dist/
```

> `node_modules` is shared with the parent workspace via a junction; no install is required.

## Demo login

Open `/login`, pick any demo account (e.g. `amina.otieno@medicore-demo.example`, role **Doctor**), then **Sign in**.
Switch roles from the avatar menu in the top bar. The sidebar navigation is filtered by role.

## Modules

Overview · Patients (+ profile) · Appointments (+ calendar) · Consultations (workspace) ·
Medical Records · Laboratory · Pharmacy · Admissions & Beds · Staff · Departments ·
Billing (+ invoice) · Reports · Audit Logs · Settings.

## Demo disclaimer

Every application page shows a **DEMO ENVIRONMENT** banner. Do not use this prototype
for real patient care, diagnosis, treatment, billing or record-keeping. Data resets on
reload and is not persisted.
