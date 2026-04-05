export const CATEGORIES = [
  "Food", "Transport", "Shopping", "Health",
  "Entertainment", "Salary", "Freelance", "Utilities", "Rent", "Investment"
];

export const CATEGORY_COLORS = {
  Food: "#E8784A",
  Transport: "#4A90E2",
  Shopping: "#9B59B6",
  Health: "#2ECC71",
  Entertainment: "#F39C12",
  Salary: "#1ABC9C",
  Freelance: "#3498DB",
  Utilities: "#E74C3C",
  Rent: "#E67E22",
  Investment: "#27AE60",
};

export const INITIAL_TRANSACTIONS = [
  { id: 1,  date: "2024-03-01", desc: "Salary Credit",        amount: 85000, category: "Salary",        type: "income"  },
  { id: 2,  date: "2024-03-02", desc: "BigBasket Groceries",  amount: 3200,  category: "Food",          type: "expense" },
  { id: 3,  date: "2024-03-03", desc: "Ola Cab",              amount: 480,   category: "Transport",     type: "expense" },
  { id: 4,  date: "2024-03-04", desc: "Myntra Order",         amount: 2800,  category: "Shopping",      type: "expense" },
  { id: 5,  date: "2024-03-05", desc: "Apollo Pharmacy",      amount: 950,   category: "Health",        type: "expense" },
  { id: 6,  date: "2024-03-07", desc: "Netflix Subscription", amount: 649,   category: "Entertainment", type: "expense" },
  { id: 7,  date: "2024-03-08", desc: "Electricity Bill",     amount: 1200,  category: "Utilities",     type: "expense" },
  { id: 8,  date: "2024-03-10", desc: "Freelance Project A",  amount: 18000, category: "Freelance",     type: "income"  },
  { id: 9,  date: "2024-03-11", desc: "House Rent",           amount: 22000, category: "Rent",          type: "expense" },
  { id: 10, date: "2024-03-12", desc: "Swiggy Lunch",         amount: 560,   category: "Food",          type: "expense" },
  { id: 11, date: "2024-03-13", desc: "Mutual Fund SIP",      amount: 10000, category: "Investment",    type: "expense" },
  { id: 12, date: "2024-03-14", desc: "Zomato Dinner",        amount: 780,   category: "Food",          type: "expense" },
  { id: 13, date: "2024-03-15", desc: "BRTS Bus Pass",        amount: 300,   category: "Transport",     type: "expense" },
  { id: 14, date: "2024-03-17", desc: "Freelance Project B",  amount: 12000, category: "Freelance",     type: "income"  },
  { id: 15, date: "2024-03-18", desc: "Crossword Books",      amount: 1200,  category: "Shopping",      type: "expense" },
  { id: 16, date: "2024-03-19", desc: "Doctor Consultation",  amount: 600,   category: "Health",        type: "expense" },
  { id: 17, date: "2024-03-20", desc: "PVR Cinemas",          amount: 990,   category: "Entertainment", type: "expense" },
  { id: 18, date: "2024-03-21", desc: "Mobile Recharge",      amount: 299,   category: "Utilities",     type: "expense" },
  { id: 19, date: "2024-03-23", desc: "Salary Credit",        amount: 85000, category: "Salary",        type: "income"  },
  { id: 20, date: "2024-03-24", desc: "Blinkit Veggies",      amount: 420,   category: "Food",          type: "expense" },
  { id: 21, date: "2024-03-25", desc: "Rapido Bike",          amount: 150,   category: "Transport",     type: "expense" },
  { id: 22, date: "2024-03-26", desc: "Amazon Order",         amount: 3400,  category: "Shopping",      type: "expense" },
  { id: 23, date: "2024-03-27", desc: "Gym Membership",       amount: 1500,  category: "Health",        type: "expense" },
  { id: 24, date: "2024-03-28", desc: "Spotify Premium",      amount: 119,   category: "Entertainment", type: "expense" },
  { id: 25, date: "2024-03-29", desc: "Water Bill",           amount: 250,   category: "Utilities",     type: "expense" },
  { id: 26, date: "2024-02-01", desc: "Salary Credit",        amount: 85000, category: "Salary",        type: "income"  },
  { id: 27, date: "2024-02-05", desc: "Rent",                 amount: 22000, category: "Rent",          type: "expense" },
  { id: 28, date: "2024-02-10", desc: "Freelance Project",    amount: 9000,  category: "Freelance",     type: "income"  },
  { id: 29, date: "2024-02-15", desc: "Groceries",            amount: 2800,  category: "Food",          type: "expense" },
  { id: 30, date: "2024-02-20", desc: "Mutual Fund SIP",      amount: 10000, category: "Investment",    type: "expense" },
  { id: 31, date: "2024-01-01", desc: "Salary Credit",        amount: 82000, category: "Salary",        type: "income"  },
  { id: 32, date: "2024-01-05", desc: "Rent",                 amount: 22000, category: "Rent",          type: "expense" },
  { id: 33, date: "2024-01-15", desc: "Groceries",            amount: 3100,  category: "Food",          type: "expense" },
  { id: 34, date: "2024-01-20", desc: "Freelance",            amount: 7000,  category: "Freelance",     type: "income"  },
];

export const MONTHLY_DATA = [
  { month: "Jan", income: 89000,  expense: 42000 },
  { month: "Feb", income: 94000,  expense: 47000 },
  { month: "Mar", income: 200000, expense: 51826 },
];

export const ROLES = {
  ADMIN: "admin",
  VIEWER: "viewer",
};