import { describe, it, expect } from "vitest";
import { calculateTradeStats, getMonthlyData } from "./tradeStats";

describe("calculateTradeStats", () => {
  it("should return default values for empty trades array", () => {
    const result = calculateTradeStats([]);
    
    expect(result).toEqual({
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      winRate: 0,
      totalProfit: 0,
      avgProfit: 0,
      bestTrade: 0,
      worstTrade: 0,
      strategyBreakdown: {},
    });
  });

  it("should calculate stats correctly for winning trades", () => {
    const trades = [
      { profitLoss: 100, strategy: "Swing Trading" },
      { profitLoss: 200, strategy: "Day Trading" },
      { profitLoss: 150, strategy: "Swing Trading" },
    ];

    const result = calculateTradeStats(trades);

    expect(result.totalTrades).toBe(3);
    expect(result.winningTrades).toBe(3);
    expect(result.losingTrades).toBe(0);
    expect(result.winRate).toBe(100);
    expect(result.totalProfit).toBe(450);
    expect(result.avgProfit).toBe(150);
    expect(result.bestTrade).toBe(200);
    expect(result.worstTrade).toBe(100);
  });

  it("should calculate stats correctly for mixed trades", () => {
    const trades = [
      { profitLoss: 100, strategy: "Swing Trading" },
      { profitLoss: -50, strategy: "Day Trading" },
      { profitLoss: 200, strategy: "Swing Trading" },
      { profitLoss: -30, strategy: "Scalping" },
    ];

    const result = calculateTradeStats(trades);

    expect(result.totalTrades).toBe(4);
    expect(result.winningTrades).toBe(2);
    expect(result.losingTrades).toBe(2);
    expect(result.winRate).toBe(50);
    expect(result.totalProfit).toBe(220);
    expect(result.avgProfit).toBe(55);
    expect(result.bestTrade).toBe(200);
    expect(result.worstTrade).toBe(-50);
  });

  it("should calculate strategy breakdown correctly", () => {
    const trades = [
      { profitLoss: 100, strategy: "Swing Trading" },
      { profitLoss: -50, strategy: "Swing Trading" },
      { profitLoss: 200, strategy: "Day Trading" },
    ];

    const result = calculateTradeStats(trades);

    expect(result.strategyBreakdown["Swing Trading"]).toEqual({
      count: 2,
      profit: 50,
      wins: 1,
    });
    expect(result.strategyBreakdown["Day Trading"]).toEqual({
      count: 1,
      profit: 200,
      wins: 1,
    });
  });

  it("should handle trades without strategy", () => {
    const trades = [
      { profitLoss: 100 },
      { profitLoss: -50, strategy: "Day Trading" },
    ];

    const result = calculateTradeStats(trades);

    expect(result.strategyBreakdown["Unknown"]).toBeDefined();
    expect(result.strategyBreakdown["Unknown"].count).toBe(1);
  });
});

describe("getMonthlyData", () => {
  it("should return empty array for no trades", () => {
    const result = getMonthlyData([]);
    expect(result).toEqual([]);
  });

  it("should group trades by month", () => {
    const trades = [
      { 
        profitLoss: 100, 
        timestamp: new Date("2024-01-15") 
      },
      { 
        profitLoss: 200, 
        timestamp: new Date("2024-01-20") 
      },
      { 
        profitLoss: -50, 
        timestamp: new Date("2024-02-10") 
      },
    ];

    const result = getMonthlyData(trades);

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({
      month: "2024-01",
      profit: 300,
      trades: 2,
    });
    expect(result[1]).toEqual({
      month: "2024-02",
      profit: -50,
      trades: 1,
    });
  });

  it("should sort months chronologically", () => {
    const trades = [
      { profitLoss: 100, timestamp: new Date("2024-03-15") },
      { profitLoss: 200, timestamp: new Date("2024-01-20") },
      { profitLoss: -50, timestamp: new Date("2024-02-10") },
    ];

    const result = getMonthlyData(trades);

    expect(result[0].month).toBe("2024-01");
    expect(result[1].month).toBe("2024-02");
    expect(result[2].month).toBe("2024-03");
  });

  it("should handle timestamps with toDate method (Firestore)", () => {
    const trades = [
      { 
        profitLoss: 100, 
        timestamp: { 
          toDate: () => new Date("2024-01-15") 
        } 
      },
    ];

    const result = getMonthlyData(trades);

    expect(result).toHaveLength(1);
    expect(result[0].month).toBe("2024-01");
  });
});
