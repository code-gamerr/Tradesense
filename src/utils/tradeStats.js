// Calculate trade statistics for dashboard

export function calculateTradeStats(trades) {
  if (trades.length === 0) {
    return {
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      winRate: 0,
      totalProfit: 0,
      avgProfit: 0,
      bestTrade: 0,
      worstTrade: 0,
      strategyBreakdown: {},
    };
  }

  const winningTrades = trades.filter(t => t.profitLoss > 0);
  const losingTrades = trades.filter(t => t.profitLoss < 0);
  const totalProfit = trades.reduce((sum, t) => sum + (t.profitLoss || 0), 0);
  
  const profitLosses = trades.map(t => t.profitLoss || 0);
  const bestTrade = Math.max(...profitLosses);
  const worstTrade = Math.min(...profitLosses);

  // Strategy breakdown
  const strategyBreakdown = {};
  trades.forEach(trade => {
    const strategy = trade.strategy || "Unknown";
    if (!strategyBreakdown[strategy]) {
      strategyBreakdown[strategy] = {
        count: 0,
        profit: 0,
        wins: 0,
      };
    }
    strategyBreakdown[strategy].count++;
    strategyBreakdown[strategy].profit += trade.profitLoss || 0;
    if (trade.profitLoss > 0) {
      strategyBreakdown[strategy].wins++;
    }
  });

  return {
    totalTrades: trades.length,
    winningTrades: winningTrades.length,
    losingTrades: losingTrades.length,
    winRate: (winningTrades.length / trades.length) * 100,
    totalProfit,
    avgProfit: totalProfit / trades.length,
    bestTrade,
    worstTrade,
    strategyBreakdown,
  };
}

export function getMonthlyData(trades) {
  const monthlyData = {};
  
  trades.forEach(trade => {
    const date = new Date(trade.timestamp?.toDate?.() || trade.timestamp);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        month: monthKey,
        profit: 0,
        trades: 0,
      };
    }
    
    monthlyData[monthKey].profit += trade.profitLoss || 0;
    monthlyData[monthKey].trades++;
  });
  
  return Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));
}
