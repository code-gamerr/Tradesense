import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import {
  createTrade,
  deleteTrade,
  updateTrade,
  watchUserTrades,
} from "../services/tradeService";
import { TradesContext } from "./tradesContextObject";
import { useAuth } from "../hooks/useAuth";
import { db } from "../services/firebase";

export function TradesProvider({ children }) {
  const { user } = useAuth();
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || !db) {
      if (!db) {
        console.warn("⚠️ Firestore not configured. Trades will not be loaded.");
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTrades([]);
      }
       
      setLoading(false);
      return;
    }

    const unsubscribe = watchUserTrades(
      user.uid,
      (items) => {
        setTrades(items);
        setLoading(false);
      },
      (err) => {
        console.error("Error loading trades:", err);
        setError("Unable to load trades");
        setLoading(false);
      }
    );
    return unsubscribe;
  }, [user]);

  const addTrade = useCallback(
    async (data) => {
      if (!user) throw new Error("User not authenticated");
      if (!db) throw new Error("Firestore not configured");
      
      // Calculate P&L
      const profitLoss = (data.exitPrice - data.entryPrice) * data.quantity;
      
      const body = {
        userId: user.uid,
        ...data,
        profitLoss,
      };
      return createTrade(body);
    },
    [user]
  );

  const editTrade = useCallback(async (id, data) => {
    if (!db) throw new Error("Firestore not configured");
    // Recalculate P&L if prices changed
    const profitLoss = (data.exitPrice - data.entryPrice) * data.quantity;
    await updateTrade(id, { ...data, profitLoss });
  }, []);

  const removeTrade = useCallback(async (id) => {
    if (!db) throw new Error("Firestore not configured");
    await deleteTrade(id);
  }, []);

  const value = useMemo(
    () => ({
      trades,
      loading,
      error,
      addTrade,
      editTrade,
      removeTrade,
    }),
    [trades, loading, error, addTrade, editTrade, removeTrade]
  );

  return <TradesContext.Provider value={value}>{children}</TradesContext.Provider>;
}

TradesProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
