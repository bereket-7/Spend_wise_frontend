export interface User {
  user_id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number?: string;
  role: 'user' | 'admin';
}

export interface Expense {
  id: number;
  amount: number;
  category: string;
  description?: string;
  date: string;
  user_id: number;
}

export interface Budget {
  id: number;
  amount: number;
  category: string;
  start_date: string;
  end_date: string;
  user_id: number;
}

export interface Income {
  id: number;
  amount: number;
  source: string;
  description?: string;
  date: string;
  user_id: number;
}

export interface Notification {
  id: number;
  notification_type: 'budget_warning' | 'budget_exceeded' | 'income_reminder' | 'expense_alert' | 'system';
  message: string;
  user_id: number;
  sent: boolean;
  read: boolean;
  created_at: string;
}

export interface FinancialHealth {
  overall_score: number;
  health_level: string;
  components: {
    savings_rate: number;
    budget_adherence: number;
    income_stability: number;
    expense_control: number;
    emergency_fund: number;
  };
  recommendations: string[];
}

export interface AuthResponse {
  token: string;
  user: User;
}
