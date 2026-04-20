import { useContext } from "react";
import { TradesContext } from "../contexts/tradesContextObject";

export function useTrades() {
  const context = useContext(TradesContext);
  if (!context) {
    throw new Error("useTrades must be used within TradesProvider");
  }
  return context;
}
