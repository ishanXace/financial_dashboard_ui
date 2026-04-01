import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { fetchTransactions, mockTransactions } from "./mock-api";

const STORAGE_KEY = "finance-dashboard-state";

const initialState = {
  role: "viewer",
  theme: "light",
  transactions: [],
  isLoading: true,
  filters: {
    searchTerm: "",
    typeFilter: "all",
    categoryFilter: "all",
    sortOrder: "newest",
    groupBy: "none",
  },
};

function sortTransactions(transactions, sortOrder) {
  return [...transactions].sort((first, second) => {
    if (sortOrder === "highest") {
      return second.amount - first.amount;
    }

    if (sortOrder === "lowest") {
      return first.amount - second.amount;
    }

    const firstDate = new Date(first.date).getTime();
    const secondDate = new Date(second.date).getTime();

    return sortOrder === "oldest"
      ? firstDate - secondDate
      : secondDate - firstDate;
  });
}

function getVisibleTransactions(transactions, filters) {
  const normalizedSearch = filters.searchTerm.trim().toLowerCase();

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesType =
      filters.typeFilter === "all" || transaction.type === filters.typeFilter;

    const matchesCategory =
      filters.categoryFilter === "all" ||
      transaction.category === filters.categoryFilter;

    const matchesSearch =
      normalizedSearch === "" ||
      transaction.category.toLowerCase().includes(normalizedSearch) ||
      transaction.type.toLowerCase().includes(normalizedSearch);

    return matchesType && matchesCategory && matchesSearch;
  });

  return sortTransactions(filteredTransactions, filters.sortOrder);
}

function groupTransactions(transactions, groupBy) {
  if (groupBy === "none") {
    return [{ label: "All transactions", items: transactions }];
  }

  const groupedMap = transactions.reduce((groups, transaction) => {
    const key = groupBy === "category" ? transaction.category : transaction.type;
    const currentGroup = groups.get(key) || [];
    currentGroup.push(transaction);
    groups.set(key, currentGroup);
    return groups;
  }, new Map());

  return Array.from(groupedMap.entries()).map(([label, items]) => ({
    label,
    items,
  }));
}

function getStoredState() {
  try {
    const rawState = window.localStorage.getItem(STORAGE_KEY);

    if (!rawState) {
      return null;
    }

    return JSON.parse(rawState);
  } catch {
    return null;
  }
}

function dashboardReducer(state, action) {
  switch (action.type) {
    case "hydrate":
      return {
        ...state,
        ...action.payload,
      };
    case "set_loading":
      return {
        ...state,
        isLoading: action.payload,
      };
    case "set_transactions":
      return {
        ...state,
        transactions: action.payload,
        isLoading: false,
      };
    case "set_role":
      return {
        ...state,
        role: action.payload,
      };
    case "set_theme":
      return {
        ...state,
        theme: action.payload,
      };
    case "set_filter":
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.name]: action.payload.value,
        },
      };
    case "add_transaction": {
      const nextTransaction = {
        id: state.transactions.length + 1,
        date: "2026-06-20",
        amount: 175,
        category: "Entertainment",
        type: "expense",
      };

      return {
        ...state,
        transactions: [nextTransaction, ...state.transactions],
      };
    }
    case "edit_transaction":
      return {
        ...state,
        transactions: state.transactions.map((transaction) =>
          transaction.id === action.payload.id
            ? { ...transaction, amount: transaction.amount + 25 }
            : transaction
        ),
      };
    default:
      return state;
  }
}

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  useEffect(() => {
    const storedState = getStoredState();

    if (storedState) {
      dispatch({
        type: "hydrate",
        payload: {
          role: storedState.role ?? initialState.role,
          theme: storedState.theme ?? initialState.theme,
          filters: {
            ...initialState.filters,
            ...storedState.filters,
          },
          transactions: storedState.transactions ?? mockTransactions,
          isLoading: false,
        },
      });

      return;
    }

    fetchTransactions().then((transactions) => {
      dispatch({ type: "set_transactions", payload: transactions });
    });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  useEffect(() => {
    if (state.isLoading) {
      return;
    }

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        role: state.role,
        theme: state.theme,
        filters: state.filters,
        transactions: state.transactions,
      })
    );
  }, [state]);

  const value = useMemo(() => {
    const visibleTransactions = getVisibleTransactions(
      state.transactions,
      state.filters
    );
    const groupedTransactions = groupTransactions(
      visibleTransactions,
      state.filters.groupBy
    );
    const categories = Array.from(
      new Set(state.transactions.map((transaction) => transaction.category))
    ).sort();

    return {
      role: state.role,
      theme: state.theme,
      isLoading: state.isLoading,
      transactions: state.transactions,
      visibleTransactions,
      groupedTransactions,
      categories,
      filters: state.filters,
      setRole: (role) => dispatch({ type: "set_role", payload: role }),
      toggleTheme: () =>
        dispatch({
          type: "set_theme",
          payload: state.theme === "light" ? "dark" : "light",
        }),
      setFilter: (name, value) =>
        dispatch({ type: "set_filter", payload: { name, value } }),
      addTransaction: () => dispatch({ type: "add_transaction" }),
      editTransaction: (transaction) =>
        dispatch({ type: "edit_transaction", payload: transaction }),
    };
  }, [state]);

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error("useDashboard must be used within DashboardProvider");
  }

  return context;
}
