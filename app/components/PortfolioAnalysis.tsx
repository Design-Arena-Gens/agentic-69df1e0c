'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface PortfolioAnalysisProps {
  investmentAmount: number;
  riskTolerance: string;
}

export default function PortfolioAnalysis({ investmentAmount, riskTolerance }: PortfolioAnalysisProps) {
  const portfolioData = riskTolerance === 'conservative'
    ? [
        { name: 'Bonds', value: 50, color: '#3b82f6' },
        { name: 'Stocks', value: 30, color: '#10b981' },
        { name: 'Cash', value: 15, color: '#f59e0b' },
        { name: 'Real Estate', value: 5, color: '#8b5cf6' },
      ]
    : riskTolerance === 'aggressive'
    ? [
        { name: 'Stocks', value: 60, color: '#10b981' },
        { name: 'Crypto', value: 15, color: '#ec4899' },
        { name: 'Growth Equity', value: 15, color: '#06b6d4' },
        { name: 'Bonds', value: 10, color: '#3b82f6' },
      ]
    : [
        { name: 'Stocks', value: 45, color: '#10b981' },
        { name: 'Bonds', value: 35, color: '#3b82f6' },
        { name: 'Real Estate', value: 15, color: '#8b5cf6' },
        { name: 'Cash', value: 5, color: '#f59e0b' },
      ];

  const metrics = [
    { label: 'Expected Annual Return', value: riskTolerance === 'aggressive' ? '12-15%' : riskTolerance === 'conservative' ? '5-7%' : '8-10%' },
    { label: 'Volatility', value: riskTolerance === 'aggressive' ? 'High' : riskTolerance === 'conservative' ? 'Low' : 'Medium' },
    { label: 'Sharpe Ratio', value: riskTolerance === 'aggressive' ? '0.85' : riskTolerance === 'conservative' ? '1.2' : '1.05' },
    { label: 'Max Drawdown', value: riskTolerance === 'aggressive' ? '-25%' : riskTolerance === 'conservative' ? '-8%' : '-15%' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Portfolio Allocation</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Asset Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={portfolioData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {portfolioData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Portfolio Metrics</h3>
          <div className="space-y-4">
            {metrics.map((metric, index) => (
              <div key={index} className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-gray-300">{metric.label}</span>
                <span className="text-white font-semibold">{metric.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-500/30">
            <h4 className="text-white font-semibold mb-2">Investment Breakdown</h4>
            <div className="space-y-2">
              {portfolioData.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-gray-300">{item.name}</span>
                  <span className="text-white font-medium">
                    ${((investmentAmount * item.value) / 100).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-emerald-500/20 rounded-xl p-4 border border-emerald-500/30">
          <div className="text-emerald-400 text-sm font-medium">Total Investment</div>
          <div className="text-white text-2xl font-bold mt-1">
            ${investmentAmount.toLocaleString()}
          </div>
        </div>
        <div className="bg-blue-500/20 rounded-xl p-4 border border-blue-500/30">
          <div className="text-blue-400 text-sm font-medium">Projected 5-Year Value</div>
          <div className="text-white text-2xl font-bold mt-1">
            ${(investmentAmount * (riskTolerance === 'aggressive' ? 1.75 : riskTolerance === 'conservative' ? 1.35 : 1.50)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-4 border border-purple-500/30">
          <div className="text-purple-400 text-sm font-medium">Diversification Score</div>
          <div className="text-white text-2xl font-bold mt-1">
            {riskTolerance === 'aggressive' ? '8.5' : riskTolerance === 'conservative' ? '9.2' : '8.8'}/10
          </div>
        </div>
      </div>
    </div>
  );
}
