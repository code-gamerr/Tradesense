// Rule-based AI insight engine (v1)
// Analyzes trading patterns and generates actionable insights

export function generateInsights(trades) {
  const insights = [];

  if (trades.length === 0) {
    return [{
      type: "info",
      message: "Start logging trades to receive personalized insights.",
    }];
  }

  // Strategy performance analysis
  const strategyStats = analyzeStrategyPerformance(trades);
  const bestStrategy = Object.entries(strategyStats)
    .sort((a, b) => b[1].winRate - a[1].winRate)[0];
  
  if (bestStrategy && bestStrategy[1].count >= 3) {
    insights.push({
      type: "success",
      message: `Your ${bestStrategy[0]} strategy has a ${bestStrategy[1].winRate.toFixed(0)}% win rate. Consider focusing on this approach.`,
    });
  }

  // Loss streak detection
  const lossStreak = detectLossStreak(trades);
  if (lossStreak >= 3) {
    insights.push({
      type: "warning",
      message: `You have ${lossStreak} consecutive losses. Consider taking a break or reviewing your strategy.`,
    });
  }

  // Day-of-week analysis
  const dayAnalysis = analyzeDayPerformance(trades);
  const bestDay = Object.entries(dayAnalysis)
    .sort((a, b) => b[1].avgProfit - a[1].avgProfit)[0];
  
  if (bestDay && bestDay[1].count >= 3) {
    insights.push({
      type: "info",
      message: `Your trades perform best on ${bestDay[0]}s with an average profit of ₹${bestDay[1].avgProfit.toFixed(2)}.`,
    });
  }

  // Overtrading detection
  const recentTrades = trades.filter(t => {
    const tradeDate = new Date(t.timestamp?.toDate?.() || t.timestamp);
    const daysDiff = (Date.now() - tradeDate) / (1000 * 60 * 60 * 24);
    return daysDiff <= 7;
  });
  
  if (recentTrades.length > 20) {
    insights.push({
      type: "warning",
      message: `You've made ${recentTrades.length} trades in the past week. Overtrading can lead to emotional decisions.`,
    });
  }

  // Risk-reward analysis
  const avgRiskReward = calculateAvgRiskReward(trades);
  if (avgRiskReward < 1.5) {
    insights.push({
      type: "warning",
      message: `Your average risk-reward ratio is ${avgRiskReward.toFixed(2)}. Aim for at least 1.5:1 for sustainable profits.`,
    });
  }

  return insights.length > 0 ? insights : [{
    type: "info",
    message: "Keep logging trades to unlock more insights!",
  }];
}

function analyzeStrategyPerformance(trades) {
  const stats = {};
  
  trades.forEach(trade => {
    const strategy = trade.strategy || "Unknown";
    if (!stats[strategy]) {
      stats[strategy] = { wins: 0, losses: 0, count: 0, totalProfit: 0 };
    }
    
    stats[strategy].count++;
    stats[strategy].totalProfit += trade.profitLoss || 0;
    
    if (trade.profitLoss > 0) {
      stats[strategy].wins++;
    } else {
      stats[strategy].losses++;
    }
  });
  
  Object.keys(stats).forEach(strategy => {
    stats[strategy].winRate = (stats[strategy].wins / stats[strategy].count) * 100;
  });
  
  return stats;
}

function detectLossStreak(trades) {
  let streak = 0;
  const sortedTrades = [...trades].sort((a, b) => {
    const dateA = new Date(a.timestamp?.toDate?.() || a.timestamp);
    const dateB = new Date(b.timestamp?.toDate?.() || b.timestamp);
    return dateB - dateA;
  });
  
  for (const trade of sortedTrades) {
    if (trade.profitLoss < 0) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

function analyzeDayPerformance(trades) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const stats = {};
  
  trades.forEach(trade => {
    const date = new Date(trade.timestamp?.toDate?.() || trade.timestamp);
    const day = days[date.getDay()];
    
    if (!stats[day]) {
      stats[day] = { count: 0, totalProfit: 0 };
    }
    
    stats[day].count++;
    stats[day].totalProfit += trade.profitLoss || 0;
  });
  
  Object.keys(stats).forEach(day => {
    stats[day].avgProfit = stats[day].totalProfit / stats[day].count;
  });
  
  return stats;
}

function calculateAvgRiskReward(trades) {
  const ratios = trades
    .filter(t => t.entryPrice && t.exitPrice)
    .map(t => {
      const risk = Math.abs(t.entryPrice - t.exitPrice);
      const reward = Math.abs(t.profitLoss) / t.quantity;
      return reward / risk;
    })
    .filter(r => !isNaN(r) && isFinite(r));
  
  if (ratios.length === 0) return 0;
  return ratios.reduce((sum, r) => sum + r, 0) / ratios.length;
}
