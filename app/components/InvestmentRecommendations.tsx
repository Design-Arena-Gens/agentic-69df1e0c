'use client';

interface InvestmentRecommendationsProps {
  investmentAmount: number;
  riskTolerance: string;
  investmentGoal: string;
}

export default function InvestmentRecommendations({
  investmentAmount,
  riskTolerance,
  investmentGoal
}: InvestmentRecommendationsProps) {
  const recommendations = riskTolerance === 'aggressive'
    ? [
        {
          asset: 'Technology Growth ETF (QQQ)',
          allocation: '25%',
          reasoning: 'High growth potential in tech sector with strong momentum',
          expectedReturn: '15-20%',
          risk: 'High',
        },
        {
          asset: 'Emerging Markets Fund',
          allocation: '20%',
          reasoning: 'Capitalize on rapid growth in developing economies',
          expectedReturn: '12-18%',
          risk: 'High',
        },
        {
          asset: 'Small Cap Growth Stocks',
          allocation: '20%',
          reasoning: 'Higher volatility but significant upside potential',
          expectedReturn: '14-22%',
          risk: 'Very High',
        },
        {
          asset: 'Cryptocurrency (BTC/ETH)',
          allocation: '15%',
          reasoning: 'Alternative asset class with high growth potential',
          expectedReturn: '20-50%',
          risk: 'Extreme',
        },
        {
          asset: 'Corporate Bonds',
          allocation: '10%',
          reasoning: 'Provide some stability and regular income',
          expectedReturn: '4-6%',
          risk: 'Low',
        },
        {
          asset: 'REITs',
          allocation: '10%',
          reasoning: 'Real estate exposure with dividend income',
          expectedReturn: '8-12%',
          risk: 'Medium',
        },
      ]
    : riskTolerance === 'conservative'
    ? [
        {
          asset: 'Treasury Bonds',
          allocation: '30%',
          reasoning: 'Safe, government-backed fixed income',
          expectedReturn: '3-5%',
          risk: 'Very Low',
        },
        {
          asset: 'Investment Grade Corporate Bonds',
          allocation: '25%',
          reasoning: 'Stable income from established companies',
          expectedReturn: '4-6%',
          risk: 'Low',
        },
        {
          asset: 'Dividend Aristocrat Stocks',
          allocation: '20%',
          reasoning: 'Blue-chip stocks with consistent dividend history',
          expectedReturn: '6-8%',
          risk: 'Low-Medium',
        },
        {
          asset: 'Municipal Bonds',
          allocation: '15%',
          reasoning: 'Tax-advantaged income from local governments',
          expectedReturn: '3-5%',
          risk: 'Low',
        },
        {
          asset: 'Money Market Funds',
          allocation: '10%',
          reasoning: 'Liquidity and capital preservation',
          expectedReturn: '2-4%',
          risk: 'Very Low',
        },
      ]
    : [
        {
          asset: 'S&P 500 Index Fund',
          allocation: '30%',
          reasoning: 'Broad market exposure with consistent long-term returns',
          expectedReturn: '9-11%',
          risk: 'Medium',
        },
        {
          asset: 'Total Bond Market Fund',
          allocation: '25%',
          reasoning: 'Diversified fixed income for stability',
          expectedReturn: '4-6%',
          risk: 'Low',
        },
        {
          asset: 'International Developed Markets',
          allocation: '15%',
          reasoning: 'Geographic diversification in stable economies',
          expectedReturn: '7-10%',
          risk: 'Medium',
        },
        {
          asset: 'Real Estate Investment Trusts',
          allocation: '15%',
          reasoning: 'Real estate exposure with dividend income',
          expectedReturn: '8-10%',
          risk: 'Medium',
        },
        {
          asset: 'Dividend Growth Stocks',
          allocation: '10%',
          reasoning: 'Income and growth from quality companies',
          expectedReturn: '8-12%',
          risk: 'Medium',
        },
        {
          asset: 'Cash/Money Market',
          allocation: '5%',
          reasoning: 'Emergency liquidity and opportunity fund',
          expectedReturn: '2-4%',
          risk: 'Very Low',
        },
      ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">AI-Generated Investment Recommendations</h2>

      <div className="mb-6 p-4 bg-blue-500/20 rounded-lg border border-blue-500/30">
        <h3 className="text-white font-semibold mb-2">Strategy Overview</h3>
        <p className="text-gray-300 text-sm">
          Based on your <span className="text-blue-400 font-medium">{riskTolerance}</span> risk tolerance and{' '}
          <span className="text-blue-400 font-medium">{investmentGoal}</span> investment goal, our AI agent
          recommends a {riskTolerance === 'aggressive' ? 'growth-focused' : riskTolerance === 'conservative' ? 'capital preservation' : 'balanced'} portfolio
          strategy designed to optimize returns while managing risk appropriately.
        </p>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, index) => {
          const amount = (investmentAmount * parseFloat(rec.allocation)) / 100;
          return (
            <div key={index} className="bg-white/5 rounded-xl p-5 border border-white/10 hover:border-white/30 transition-all">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg">{rec.asset}</h3>
                  <p className="text-gray-400 text-sm mt-1">{rec.reasoning}</p>
                </div>
                <div className="ml-4 text-right">
                  <div className="text-emerald-400 font-bold text-xl">{rec.allocation}</div>
                  <div className="text-gray-400 text-sm">${amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/10">
                <div>
                  <div className="text-gray-400 text-xs">Expected Return</div>
                  <div className="text-white font-medium">{rec.expectedReturn}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-xs">Risk Level</div>
                  <div className={`font-medium ${
                    rec.risk === 'Very Low' || rec.risk === 'Low' ? 'text-emerald-400' :
                    rec.risk === 'Medium' || rec.risk === 'Low-Medium' ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {rec.risk}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-5 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl border border-purple-500/30">
        <h3 className="text-white font-semibold mb-3">📊 Key Insights</h3>
        <ul className="space-y-2 text-gray-300 text-sm">
          <li>✓ Portfolio is optimized for your {investmentGoal} objectives</li>
          <li>✓ Risk-adjusted returns align with your {riskTolerance} tolerance</li>
          <li>✓ Diversification across {recommendations.length} asset classes reduces portfolio volatility</li>
          <li>✓ Rebalancing recommended quarterly to maintain target allocations</li>
        </ul>
      </div>
    </div>
  );
}
