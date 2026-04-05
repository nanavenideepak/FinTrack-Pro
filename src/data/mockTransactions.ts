export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: "income" | "expense";
  amount: number;
}

export const CATEGORIES = [
  "Food", "Transport", "Shopping", "Entertainment",
  "Healthcare", "Utilities", "Salary", "Freelance", "Investment"
] as const;

export const mockTransactions: Transaction[] = [
  { id: "t1", date: "2024-11-01", description: "Monthly Salary", category: "Salary", type: "income", amount: 75000 },
  { id: "t2", date: "2024-11-03", description: "Grocery Shopping", category: "Food", type: "expense", amount: 3200 },
  { id: "t3", date: "2024-11-05", description: "Uber Rides", category: "Transport", type: "expense", amount: 1500 },
  { id: "t4", date: "2024-11-08", description: "Freelance Web Design", category: "Freelance", type: "income", amount: 15000 },
  { id: "t5", date: "2024-11-12", description: "Netflix & Spotify", category: "Entertainment", type: "expense", amount: 799 },
  { id: "t6", date: "2024-11-15", description: "Electricity Bill", category: "Utilities", type: "expense", amount: 2400 },
  { id: "t7", date: "2024-11-20", description: "New Shoes", category: "Shopping", type: "expense", amount: 4500 },
  { id: "t8", date: "2024-12-01", description: "Monthly Salary", category: "Salary", type: "income", amount: 75000 },
  { id: "t9", date: "2024-12-03", description: "Restaurant Dinner", category: "Food", type: "expense", amount: 2800 },
  { id: "t10", date: "2024-12-07", description: "Metro Card Recharge", category: "Transport", type: "expense", amount: 1000 },
  { id: "t11", date: "2024-12-10", description: "Mutual Fund SIP", category: "Investment", type: "income", amount: 10000 },
  { id: "t12", date: "2024-12-14", description: "Winter Jacket", category: "Shopping", type: "expense", amount: 6500 },
  { id: "t13", date: "2024-12-18", description: "Doctor Visit", category: "Healthcare", type: "expense", amount: 1500 },
  { id: "t14", date: "2024-12-22", description: "Internet Bill", category: "Utilities", type: "expense", amount: 999 },
  { id: "t15", date: "2024-12-28", description: "Freelance Logo Design", category: "Freelance", type: "income", amount: 8000 },
  { id: "t16", date: "2025-01-01", description: "Monthly Salary", category: "Salary", type: "income", amount: 78000 },
  { id: "t17", date: "2025-01-04", description: "Weekly Groceries", category: "Food", type: "expense", amount: 2900 },
  { id: "t18", date: "2025-01-09", description: "Movie Tickets", category: "Entertainment", type: "expense", amount: 600 },
  { id: "t19", date: "2025-01-13", description: "Cab to Airport", category: "Transport", type: "expense", amount: 2200 },
  { id: "t20", date: "2025-01-18", description: "Pharmacy", category: "Healthcare", type: "expense", amount: 850 },
  { id: "t21", date: "2025-01-25", description: "Dividend Income", category: "Investment", type: "income", amount: 5000 },
  { id: "t22", date: "2025-02-01", description: "Monthly Salary", category: "Salary", type: "income", amount: 78000 },
  { id: "t23", date: "2025-02-05", description: "Swiggy Orders", category: "Food", type: "expense", amount: 3800 },
  { id: "t24", date: "2025-02-10", description: "Gym Membership", category: "Healthcare", type: "expense", amount: 3000 },
  { id: "t25", date: "2025-02-14", description: "Valentine Gift", category: "Shopping", type: "expense", amount: 5200 },
  { id: "t26", date: "2025-02-19", description: "Freelance App Dev", category: "Freelance", type: "income", amount: 25000 },
  { id: "t27", date: "2025-02-24", description: "Gas Bill", category: "Utilities", type: "expense", amount: 1200 },
  { id: "t28", date: "2025-03-01", description: "Monthly Salary", category: "Salary", type: "income", amount: 80000 },
  { id: "t29", date: "2025-03-05", description: "Concert Tickets", category: "Entertainment", type: "expense", amount: 4000 },
  { id: "t30", date: "2025-03-10", description: "Zara Clothing", category: "Shopping", type: "expense", amount: 7800 },
  { id: "t31", date: "2025-03-15", description: "Auto Rides", category: "Transport", type: "expense", amount: 1800 },
  { id: "t32", date: "2025-03-20", description: "Electricity Bill", category: "Utilities", type: "expense", amount: 2600 },
  { id: "t33", date: "2025-03-25", description: "Freelance Consulting", category: "Freelance", type: "income", amount: 12000 },
  { id: "t34", date: "2025-04-01", description: "Monthly Salary", category: "Salary", type: "income", amount: 80000 },
  { id: "t35", date: "2025-04-03", description: "Groceries & Vegetables", category: "Food", type: "expense", amount: 3500 },
  { id: "t36", date: "2025-04-05", description: "Bus Pass", category: "Transport", type: "expense", amount: 1200 },
  { id: "t37", date: "2025-04-08", description: "Eye Checkup", category: "Healthcare", type: "expense", amount: 2000 },
  { id: "t38", date: "2025-04-10", description: "Stock Returns", category: "Investment", type: "income", amount: 8500 },
];
