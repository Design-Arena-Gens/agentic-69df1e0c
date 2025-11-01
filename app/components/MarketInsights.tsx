'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function MarketInsights() {
  const marketData = [
    { month: 'Jan', sp500: 4200, bonds: 102, gold: 1850 },
    { month: 'Feb', sp500: 4350, bonds: 101, gold: 1870 },
    { month: 'Mar', sp500: 4280, bonds: 100, gold: 1920 },
    { month: 'Apr', sp500: 4450, bonds: 99, gold: 1950 },
    { month: 'May', sp500: 4520, bonds: 98, gold: 1980 },
    { month: 'Jun', sp500: 4650, bonds: 97, gold: 2010 },
  ];

  const marketIndicators = [
    {
      name: 'VIX (Volatility Index)',
      value: '16.5',
      change: '-2.3%',
      trend: 'down',
      interpretation: 'Low volatility indicates market stability',
    },
    {
      name: 'S&P 500 P/E Ratio',
      value: '22.8',
      change: '+1.2%',
      trend: 'up',
      interpretation: 'Slightly elevated valuations, exercise caution',
    },
    {
      name: '10-Year Treasury Yield',
      value: '4.25%',
      change: '+0.15%',
      trend: 'up',
      interpretation: 'Rising rates may pressure growth stocks',
    },
    {
      name: 'USD Index',
      value: '103.5',
      change: '-0.8%',
      trend: 'down',
      interpretation: 'Weaker dollar benefits international investments',
    },
  ];

  const insights = [
    {
      title: 'Market Sentiment',
      icon: '📈',
      status: 'Bullish',
      description: 'Strong corporate earnings and stable economic indicators support continued growth. However, monitor inflation data closely.',
    },
    {
      title: 'Sector Rotation',
      icon: '🔄',
      status: 'Technology Leading',
      description: 'Technology and healthcare sectors showing strength. Energy sector experiencing volatility due to geopolitical factors.',
    },
    {
      title: 'Interest Rate Outlook',
      icon: '💰',
      status: 'Stable to Rising',
      description: 'Fed signaling potential rate hold in near term. Bond yields stabilizing after recent increases.',
    },
    {
      title: 'Global Markets',
      icon: '🌍',
      status: 'Mixed Performance',
      description: 'Emerging markets showing resilience. European markets facing headwinds from economic slowdown concerns.',
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Market Insights & Analysis</h2>

      <div className="bg-white/5 rounded-xl p-6 mb-6">
        <h3 className="text-lg font-semibold text-white mb-4">Market Performance Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={marketData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="month" stroke="#9ca3af" />
            <YAxis yAxisId="left" stroke="#9ca3af" />
            <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="sp500" stroke="#10b981" strokeWidth={2} name="S&P 500" />
            <Line yAxisId="right" type="monotone" dataKey="bonds" stroke="#3b82f6" strokeWidth={2} name="Bonds" />
            <Line yAxisId="right" type="monotone" dataKey="gold" stroke="#f59e0b" strokeWidth={2} name="Gold" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {marketIndicators.map((indicator, index) => (
          <div key={index} className="bg-white/5 rounded-xl p-5 border border-white/10">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-white font-semibold">{indicator.name}</h3>
              <span className={`text-lg font-bold ${
                indicator.trend === 'up' ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {indicator.trend === 'up' ? '↑' : '↓'} {indicator.change}
              </span>
            </div>
            <div className="text-3xl font-bold text-white mb-2">{indicator.value}</div>
            <p className="text-gray-400 text-sm">{indicator.interpretation}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <div key={index} className="bg-gradient-to-br from-white/5 to-white/10 rounded-xl p-5 border border-white/20">
            <div className="flex items-start mb-3">
              <span className="text-3xl mr-3">{insight.icon}</span>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-lg">{insight.title}</h3>
                <span className="text-blue-400 text-sm font-medium">{insight.status}</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm">{insight.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-500/30">
        <h3 className="text-white font-semibold mb-3 flex items-center">
          <span className="text-2xl mr-2">🤖</span>
          AI Agent Analysis
        </h3>
        <p className="text-gray-300 text-sm mb-4">
          Our investment agent continuously monitors market conditions, economic indicators, and sentiment data
          to provide real-time insights. Current analysis suggests a cautiously optimistic outlook with selective
          opportunities in quality growth stocks and defensive positions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          <div className="bg-white/10 rounded-lg p-3">
            <div className="text-emerald-400 text-xs font-medium">Opportunity Score</div>
            <div className="text-white text-xl font-bold">7.5/10</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="text-yellow-400 text-xs font-medium">Risk Level</div>
            <div className="text-white text-xl font-bold">Medium</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="text-blue-400 text-xs font-medium">Confidence</div>
            <div className="text-white text-xl font-bold">82%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
