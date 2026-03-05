# Spend Wise Frontend

A modern, feature-rich React + TypeScript frontend for the Spend Wise AI-powered financial wellness platform.

## 🚀 Features Implemented

### Authentication
- ✅ User login with JWT
- ✅ User registration
- ✅ Protected routes
- ✅ Auto token management

### Dashboard
- ✅ Overview with financial summary
- ✅ Real-time notifications badge
- ✅ Responsive sidebar navigation
- ✅ Multi-page layout

### Expense Management
- ✅ View all expenses in table format
- ✅ Add new expenses with form
- ✅ AI-powered smart categorization (auto-suggest on blur)
- ✅ Delete expenses
- ✅ Real-time updates

### Budget Management
- ✅ Create budgets by category
- ✅ Visual progress bars
- ✅ Spending vs budget tracking
- ✅ Over-budget warnings
- ✅ Delete budgets

### Income Tracking
- ✅ Add income sources
- ✅ Income summary dashboard
- ✅ Total, average, and count metrics
- ✅ Delete income entries

### Financial Health
- ✅ Overall health score (0-100)
- ✅ 5 component breakdown with progress bars
- ✅ Personalized recommendations
- ✅ Color-coded health levels
- ✅ Detailed explanations

### Subscription Detection
- ✅ Auto-detect recurring subscriptions
- ✅ Monthly and annual cost calculations
- ✅ Subscription insights
- ✅ Frequency tracking
- ✅ Total cost summaries

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TanStack Query** - Server state management
- **Zustand** - Client state management
- **React Router v6** - Routing
- **Tailwind CSS v4** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

## 📦 Installation

```bash
cd frontend/Spend_wise_frontend
npm install
```

## 🔧 Configuration

Create `.env` file:
```env
VITE_API_URL=http://localhost:8000
```

## 🏃 Running the App

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── api/                    # API service layer
│   ├── client.ts          # Axios instance with interceptors
│   ├── auth.ts            # Authentication endpoints
│   ├── expenses.ts        # Expense CRUD + categorization
│   ├── budgets.ts         # Budget management
│   ├── income.ts          # Income + notifications
│   └── financialHealth.ts # Health score + subscriptions
├── features/              # Feature modules
│   ├── auth/
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   └── dashboard/
│       ├── Dashboard.tsx       # Main layout with sidebar
│       ├── Overview.tsx        # Summary dashboard
│       ├── Expenses.tsx        # Expense management
│       ├── Budgets.tsx         # Budget tracking
│       ├── Income.tsx          # Income tracking
│       ├── FinancialHealth.tsx # Health score
│       └── Subscriptions.tsx   # Subscription detection
├── stores/                # Zustand stores
│   └── authStore.ts       # Auth state management
├── types/                 # TypeScript definitions
│   └── index.ts           # All interfaces
├── App.tsx                # Root component with routing
└── main.tsx               # Entry point
```

## 🎯 Key Features Explained

### Smart Categorization
When adding an expense, type a description and blur the field - the AI will automatically suggest a category based on your backend's smart categorization engine.

### Financial Health Score
Calculated from 5 components:
- Savings Rate (20 points)
- Budget Adherence (20 points)
- Income Stability (20 points)
- Expense Control (20 points)
- Emergency Fund (20 points)

### Subscription Detection
Automatically scans your expenses for recurring patterns over 90 days and identifies subscriptions like Netflix, Spotify, etc.

## 🔐 Authentication Flow

1. User logs in → JWT token stored in localStorage
2. Token automatically added to all API requests via Axios interceptor
3. 401 responses trigger auto-logout and redirect to login
4. Protected routes check auth state before rendering

## 🎨 UI/UX Features

- Responsive design (mobile, tablet, desktop)
- Loading states for all async operations
- Toast notifications for user feedback
- Color-coded health indicators
- Progress bars for budgets
- Empty states with helpful messages
- Emoji icons for visual appeal

## 📊 API Integration

All backend endpoints are integrated:
- `/auth/login` & `/auth/register`
- `/expenses` (GET, POST, DELETE)
- `/budgets` (GET, POST, DELETE)
- `/incomes` (GET, POST, DELETE)
- `/incomes/summary`
- `/financial-health`
- `/subscriptions`
- `/smart-categorize`
- `/notifications/unread-count`

## 🚦 Getting Started

1. Start the backend server:
   ```bash
   cd backend/Spend_Wise
   python app.py
   ```

2. Start the frontend:
   ```bash
   cd frontend/Spend_wise_frontend
   npm run dev
   ```

3. Open http://localhost:5173
4. Register a new account or login
5. Start tracking your finances!

## 🔄 State Management

- **Server State**: TanStack Query handles caching, refetching, and synchronization
- **Client State**: Zustand manages auth state (user, token)
- **Form State**: React useState for local form management

## 🎯 Next Steps

Potential enhancements:
- [ ] Charts and graphs (recharts)
- [ ] Export data to CSV
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Expense filters and search
- [ ] Budget alerts
- [ ] Multi-currency support
- [ ] Receipt upload

## 📝 Notes

- All API calls use the centralized Axios client
- JWT token is automatically attached to requests
- Query keys are consistent for cache invalidation
- Toast notifications provide user feedback
- TypeScript ensures type safety across the app

---

Built with ❤️ for financial wellness
