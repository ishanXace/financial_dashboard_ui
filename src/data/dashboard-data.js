export const summaryCards = [
    {
      title: "Total Balance",
      amount: 24580,
      note: "+8.2% from last month",
      tone: "balance",
    },
    {
      title: "Income",
      amount: 8400,
      note: "Salary and freelance",
      tone: "income",
    },
    {
      title: "Expenses",
      amount: 3920,
      note: "Core monthly spending",
      tone: "expense",
    },
  ];
  
  export const balanceTrend = [
    { label: "Jan", value: 16800 },
    { label: "Feb", value: 18250 },
    { label: "Mar", value: 17600 },
    { label: "Apr", value: 19400 },
    { label: "May", value: 22100 },
    { label: "Jun", value: 24580 },
  ];
  
  export const spendingBreakdown = [
    { label: "Housing", value: 1450, color: "#2f6fed" },
    { label: "Food", value: 860, color: "#15a37d" },
    { label: "Transport", value: 520, color: "#f59e0b" },
    { label: "Shopping", value: 640, color: "#ef4444" },
    { label: "Bills", value: 450, color: "#8b5cf6" },
  ];
  
  export const roleDetails = {
    viewer: {
      label: "Viewer",
      message: "Can explore balances and transactions, but cannot change any records.",
    },
    admin: {
      label: "Admin",
      message: "Can review data and also add or edit transactions for demonstration.",
    },
  };
  
  export const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  
  export const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });