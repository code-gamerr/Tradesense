import { describe, it, expect } from "vitest";
import { generateInsights } from "./aiInsights";

describe("generateInsights", () => {
  it("should return info message for empty trades", () => {
    const insights = generateInsights([]);
    
    expect(insights).toHaveLength(1);
    expect(insights[0].type).toBe("info");
    expect(insights[0].message).toContain("Start logging trades");
  });

  it("should detect best performing strategy", () => {
    const trades = [
      { profitLoss: 100, strategy: "Swing Trading", timestamp: new Date("2024-01-01") },
      { profitLoss: 200, strategy: "Swing Trading", timestamp: new Date("2024-01-02") },
      { profitLoss: 150, strategy: "Swing Trading", timestamp: new Date("2024-01-03") },
      { profitLoss: -50, strategy: "Day Trading", timestamp: new Date("2024-01-04") },
    ];

    const insights = generateInsights(trades);
    const strategyInsight = insights.find(i => i.message.includes("Swing Trading"));
    
    expect(strategyInsight).toBeDefined();
    expect(strategyInsight.type).toBe("success");
    expect(strategyInsight.message).toContain("100% win rate");
  });

  it("should detect loss streaks", () => {
    const trades = [
      { profitLoss: -50, strategy: "Day Trading", timestamp: new Date("2024-01-03") },
      { profitLoss: -30, strategy: "Day Trading", timestamp: new Date("2024-01-02") },
      { profitLoss: -20, strategy: "Day Trading", timestamp: new Date("2024-01-01") },
    ];

    const insights = generateInsights(trades);
    const lossStreakInsight = insights.find(i => i.message.includes("consecutive losses"));
    
    expect(lossStreakInsight).toBeDefined();
    expect(lossStreakInsight.type).toBe("warning");
  });

  it("should detect overtrading", () => {
    const recentDate = new Date();
    const trades = Array.from({ length: 25 }, (_, i) => ({
      profitLoss: 100,
      strategy: "Day Trading",
      timestamp: new Date(recentDate.getTime() - i * 1000 * 60 * 60 * 6),
      entryPrice: 100,
      exitPrice: 101,
      quantity: 100,
    }));

    const insights = generateInsights(trades);
    const overtradingInsight = insights.find(i => i.message && i.message.includes("past week"));
    
    expect(overtradingInsight).toBeDefined();
    expect(overtradingInsight.type).toBe("warning");
  });

  it("should analyze day-of-week performance", () => {
    const trades = [
      { profitLoss: 100, strategy: "Day Trading", timestamp: new Date("2024-01-01") },
      { profitLoss: 150, strategy: "Day Trading", timestamp: new Date("2024-01-08") },
      { profitLoss: 200, strategy: "Day Trading", timestamp: new Date("2024-01-15") },
      { profitLoss: -50, strategy: "Day Trading", timestamp: new Date("2024-01-02") },
    ];

    const insights = generateInsights(trades);
    const dayInsight = insights.find(i => i.message.includes("perform best on"));
    
    expect(dayInsight).toBeDefined();
    expect(dayInsight.type).toBe("info");
  });

  it("should detect poor risk-reward ratio", () => {
    const trades = [
      { 
        profitLoss: 50, 
        strategy: "Day Trading", 
        timestamp: new Date("2024-01-01"),
        entryPrice: 100,
        exitPrice: 105,
        quantity: 10,
      },
      { 
        profitLoss: 30, 
        strategy: "Day Trading", 
        timestamp: new Date("2024-01-02"),
        entryPrice: 200,
        exitPrice: 203,
        quantity: 10,
      },
    ];

    const insights = generateInsights(trades);
    const riskRewardInsight = insights.find(i => i.message.includes("risk-reward ratio"));
    
    expect(riskRewardInsight).toBeDefined();
    expect(riskRewardInsight.type).toBe("warning");
  });

  it("should handle Firestore timestamp format", () => {
    const trades = [
      { 
        profitLoss: 100, 
        strategy: "Swing Trading", 
        timestamp: { 
          toDate: () => new Date("2024-01-01") 
        } 
      },
    ];

    const insights = generateInsights(trades);
    
    expect(insights).toBeDefined();
    expect(insights.length).toBeGreaterThan(0);
  });
});
