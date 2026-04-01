export const mockTransactions = [
    { id: 1, date: "2026-06-18", amount: 3200, category: "Salary", type: "income" },
    { id: 2, date: "2026-06-16", amount: 82, category: "Food", type: "expense" },
    { id: 3, date: "2026-06-15", amount: 145, category: "Transport", type: "expense" },
    { id: 4, date: "2026-06-14", amount: 640, category: "Freelance", type: "income" },
    { id: 5, date: "2026-06-13", amount: 210, category: "Shopping", type: "expense" },
    { id: 6, date: "2026-06-11", amount: 1200, category: "Housing", type: "expense" },
    { id: 7, date: "2026-06-10", amount: 95, category: "Bills", type: "expense" },
    { id: 8, date: "2026-06-08", amount: 430, category: "Bonus", type: "income" },
  ];
  
  export function fetchTransactions() {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        resolve(mockTransactions);
      }, 700);
    });
  }