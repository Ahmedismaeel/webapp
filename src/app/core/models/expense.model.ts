export interface ExpenseSplit {
  id?: string;
  expense_id?: string;
  user_id: string;
  user_name?: string;
  amount_owed?: number; // For reading
  amount?: number; // For creation
}

export interface Expense {
  id: string;
  group_id: string;
  paid_by: string;
  paid_by_name?: string;
  title: string;
  amount: number;
  split_type: 'equal' | 'exact' | 'percentage';
  splits?: ExpenseSplit[];
  date: string;
  created_at: string;
}

export interface Balance {
  id: string;
  name: string;
  balance: number;
}

export interface Settlement {
  id: string;
  group_id: string;
  from_user_id: string;
  from_name?: string;
  to_user_id: string;
  to_name?: string;
  amount: number;
  settled_at: string;
}

export interface CreateExpenseRequest {
  groupId: string;
  title: string;
  amount: number;
  splitType: 'equal' | 'exact' | 'percentage';
  splits: { userId: string; amount: number }[];
}

export interface CreateSettlementRequest {
  groupId: string;
  toUserId: string;
  amount: number;
}

