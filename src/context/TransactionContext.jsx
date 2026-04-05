import { createContext, useContext, useReducer, useEffect } from "react";
import { mockTransactions } from "../data/mockData";
import { generateId } from "../utils/helpers";

const TransactionContext = createContext();

const STORAGE_KEY = "finance_transactions";

function getInitialTransactions() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return mockTransactions;
    }
  }
  return mockTransactions;
}

function transactionReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { ...action.payload, id: generateId(state) }];
    case "UPDATE":
      return state.map((t) => (t.id === action.payload.id ? action.payload : t));
    case "DELETE":
      return state.filter((t) => t.id !== action.payload);
    case "RESET":
      return mockTransactions;
    default:
      return state;
  }
}

export function TransactionProvider({ children }) {
  const [transactions, dispatch] = useReducer(transactionReducer, null, getInitialTransactions);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (txn) => dispatch({ type: "ADD", payload: txn });
  const updateTransaction = (txn) => dispatch({ type: "UPDATE", payload: txn });
  const deleteTransaction = (id) => dispatch({ type: "DELETE", payload: id });
  const resetTransactions = () => dispatch({ type: "RESET" });

  return (
    <TransactionContext.Provider
      value={{ transactions, addTransaction, updateTransaction, deleteTransaction, resetTransactions }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (!context) throw new Error("useTransactions must be used within TransactionProvider");
  return context;
}
