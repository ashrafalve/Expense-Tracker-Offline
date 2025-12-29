# Expense & Subscription Tracker

A complete offline-first React + Vite web application for tracking expenses, income, and subscriptions. Built with TypeScript, TailwindCSS, and Recharts for data visualization.

## Features

- ✅ **Expense Management**: Add, edit, and delete expenses with categories (Food, Transport, Bills, Entertainment, Other)
- ✅ **Income Tracking**: Track all income sources with dates and amounts
- ✅ **Subscription Management**: Manage recurring subscriptions with different frequencies (weekly, monthly, yearly)
- ✅ **Dashboard**: View total balance, category-wise summaries, and visual charts
- ✅ **Offline-First**: All data stored in localStorage, works completely offline
- ✅ **Dark Mode**: Toggle between light and dark themes
- ✅ **Search & Filter**: Search expenses by name and filter by category
- ✅ **CSV Export**: Export all data as CSV file
- ✅ **Responsive Design**: Mobile-friendly interface that works on all devices

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS framework
- **Recharts** - Chart library for data visualization
- **localStorage** - Offline data storage

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx
│   ├── ExpenseManager.tsx
│   ├── IncomeManager.tsx
│   ├── SubscriptionManager.tsx
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   └── ...
├── hooks/              # Custom React hooks
│   ├── useAppData.ts
│   └── useDarkMode.ts
├── services/           # Business logic
│   └── storage.ts      # localStorage operations
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Utility functions
│   └── csvExport.ts
└── App.tsx            # Main app component
```

## Converting to APK with Capacitor

To convert this web app into an Android APK:

1. **Install Capacitor**:
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init
```

2. **Add Android platform**:
```bash
npx cap add android
```

3. **Build the app**:
```bash
npm run build
npx cap copy
```

4. **Open in Android Studio**:
```bash
npx cap open android
```

5. **Build APK** in Android Studio or use Gradle:
```bash
cd android
./gradlew assembleRelease
```

## Data Storage

All data is stored in the browser's `localStorage` under the key `expense-tracker-data`. The app includes placeholder data for testing purposes.

### Data Structure

```typescript
{
  expenses: Expense[],
  income: Income[],
  subscriptions: Subscription[]
}
```

## Features in Detail

### Dashboard
- Total Income, Expenses, and Balance
- Pie chart showing expense distribution by category
- Bar chart showing monthly expense trends
- Category-wise summary cards

### Expenses
- Add expenses with name, category, amount, and date
- Edit and delete existing expenses
- Search by name
- Filter by category

### Income
- Add income entries with name, amount, and date
- Edit and delete income entries
- Search functionality

### Subscriptions
- Add subscriptions with name, amount, frequency, and start date
- Support for weekly, monthly, and yearly frequencies
- Edit and delete subscriptions
- Search functionality

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript
- localStorage API
- CSS Grid and Flexbox

## License

This project is open source and available for personal and commercial use.
