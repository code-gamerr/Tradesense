import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import {
  addToWatchlist,
  removeFromWatchlist,
  updateWatchlistItem,
  watchUserWatchlist,
} from "../services/watchlistService";
import { WatchlistContext } from "./watchlistContextObject";
import { useAuth } from "../hooks/useAuth";
import { db } from "../services/firebase";

export function WatchlistProvider({ children }) {
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || !db) {
      if (!db) {
        console.warn("⚠️ Firestore not configured. Watchlist will not be loaded.");
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWatchlist([]);
      }
       
      setLoading(false);
      return;
    }

    const unsubscribe = watchUserWatchlist(
      user.uid,
      (items) => {
        setWatchlist(items);
        setLoading(false);
      },
      (err) => {
        console.error("Error loading watchlist:", err);
        setError("Unable to load watchlist");
        setLoading(false);
      }
    );
    return unsubscribe;
  }, [user]);

  const addStock = useCallback(
    async (data) => {
      if (!user) throw new Error("User not authenticated");
      if (!db) throw new Error("Firestore not configured");
      const body = {
        userId: user.uid,
        ...data,
      };
      return addToWatchlist(body);
    },
    [user]
  );

  const updateStock = useCallback(async (id, data) => {
    if (!db) throw new Error("Firestore not configured");
    await updateWatchlistItem(id, data);
  }, []);

  const removeStock = useCallback(async (id) => {
    if (!db) throw new Error("Firestore not configured");
    await removeFromWatchlist(id);
  }, []);

  const value = useMemo(
    () => ({
      watchlist,
      loading,
      error,
      addStock,
      updateStock,
      removeStock,
    }),
    [watchlist, loading, error, addStock, updateStock, removeStock]
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

WatchlistProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
