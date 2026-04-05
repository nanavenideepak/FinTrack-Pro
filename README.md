# FinTrack Pro - Personal Finance Dashboard

FinTrack Pro is a modern, responsive personal finance dashboard built to track transactions, visualize spending patterns, and provide smart insights. Designed for simplicity, speed, and cross-device compatibility.

## 🚀 Features

### Core Dashboard
* **Real-time Statistics:** Track Total Balance, Income, Expenses, and Savings Rate.
* **Interactive Charts:** Area charts for balance trends and Donut charts for category breakdowns.
* **Smart Insights:** Automated observations about spending habits, highest single expenses, and top categories.

### Transaction Management
* **Full CRUD Operations:** Add, edit, and delete transactions (in Admin mode).
* **Undo Delete:** "Oops" protection - immediately restore accidentally deleted transactions via toast notifications!
* **Advanced Filtering:** Text search, type filtering, and category filtering.
* **Pagination & Sorting:** Sort by Date or Amount with smooth pagination.

### Unique Touches & Enhancements
* **Budget Goals:** Set monthly spending limits per category. Visual progress bars turn amber/red when approaching or exceeding limits.
* **Keyboard Shortcuts:** Built for power users. Press `?` anytime to view available shortcuts.
* **Data Persistence:** Uses `localStorage` to save user transactions, settings, and budget goals securely on the client.
* **Role-Based UI:** Toggle between "Viewer" (Read-only) and "Admin" using the dropdown in the navigation bar.
* **Exports:** Export filtered transactions as CSV or JSON for external accounting.
* **Lazy Loading & Skeletons:** Pages are dynamically imported with animated skeleton fallbacks for optimal performance.
* **Dark Mode:** System-aware, user-toggleable sleek dark mode via Tailwind.
* **Print-Friendly Styles:** Just hit `Ctrl+P` - the UI automatically strips navigation and backgrounds for clean reports.

## 🛠 Tech Stack

* **React 18** + **TypeScript**
* **Vite** (Next Generation Frontend Tooling)
* **Zustand 5** (Lightweight, hook-based State Management)
* **Tailwind CSS** (Utility-first CSS)
* **shadcn/ui** & **Radix UI** (Accessible primitives)
* **Framer Motion** (Spring animations & exit transitions)
* **Recharts** (Declarative chart components)
* **React Hook Form** + **Zod** (Form validation)

## 📦 Local Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd fintrack-pro
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

4. **View in Browser:**
   Open [http://localhost:8080](http://localhost:8080) to experience FinTrack Pro.

## 🎨 Architecture & Design Decisions

### 1. State Management (Zustand)
Instead of dealing with Context API hell or Redux boilerplate, Zanzibar was selected. It provides a single source of truth `financeStore.ts` that automatically syncs with `localStorage`. It manages:
* Transactions
* Filters and Sorting Preferences
* Selected UI Role
* Sidebar & Dark mode state
* Budget category limits

### 2. Mocking Backend & Roles
Since the assignment specifies a frontend-focused evaluation:
* Initial mock data drops the user right into a realistic, populated dashboard.
* Simulated roles rely on a simple state toggle (`viewer` vs `admin`) preventing non-admins from rendering Edit/Delete/Add buttons and overriding forms.

### 3. UX Polish
* **Framer Motion:** Every interaction (from modal appearances to chart stagger entry) uses physics-based spring animations to feel organic.
* **Accessibility:** ARIA labels on inputs, keyboard traps on modals (`KeyboardShortcutsModal.tsx`), and clear contrast ratios on category badges.
* **Responsiveness:** Collapsible sidebars and CSS Grid ensure the dashboard fits perfectly on a phone, tablet, or ultrawide monitor.

---
*Built as a submission for the Frontend Developer Intern assignment.*
