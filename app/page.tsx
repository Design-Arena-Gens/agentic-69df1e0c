'use client';

import { useState } from 'react';
import PortfolioAnalysis from './components/PortfolioAnalysis';
import InvestmentRecommendations from './components/InvestmentRecommendations';
import RiskAssessment from './components/RiskAssessment';
import MarketInsights from './components/MarketInsights';

export default function Home() {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [investmentAmount, setInvestmentAmount] = useState('10000');
  const [riskTolerance, setRiskTolerance] = useState('moderate');
  const [investmentGoal, setInvestmentGoal] = useState('growth');
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 1500);
  };

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
            Investment Agent
          </h1>
          <p className="text-gray-300 text-lg">
            AI-Powered Investment Analysis & Portfolio Management
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/20">
          <h2 className="text-2xl font-semibold text-white mb-4">Your Investment Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Investment Amount ($)
              </label>
              <input
                type="number"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="10000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Risk Tolerance
              </label>
              <select
                value={riskTolerance}
                onChange={(e) => setRiskTolerance(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="conservative" className="bg-slate-800">Conservative</option>
                <option value="moderate" className="bg-slate-800">Moderate</option>
                <option value="aggressive" className="bg-slate-800">Aggressive</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Investment Goal
              </label>
              <select
                value={investmentGoal}
                onChange={(e) => setInvestmentGoal(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="growth" className="bg-slate-800">Growth</option>
                <option value="income" className="bg-slate-800">Income</option>
                <option value="balanced" className="bg-slate-800">Balanced</option>
                <option value="preservation" className="bg-slate-800">Capital Preservation</option>
              </select>
            </div>
          </div>
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="mt-4 w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {analyzing ? 'Analyzing...' : 'Analyze Portfolio'}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6 overflow-x-auto">
          {[
            { id: 'portfolio', label: 'Portfolio Analysis' },
            { id: 'recommendations', label: 'Recommendations' },
            { id: 'risk', label: 'Risk Assessment' },
            { id: 'market', label: 'Market Insights' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white/20 text-white border border-white/30'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          {activeTab === 'portfolio' && (
            <PortfolioAnalysis
              investmentAmount={parseFloat(investmentAmount)}
              riskTolerance={riskTolerance}
            />
          )}
          {activeTab === 'recommendations' && (
            <InvestmentRecommendations
              investmentAmount={parseFloat(investmentAmount)}
              riskTolerance={riskTolerance}
              investmentGoal={investmentGoal}
            />
          )}
          {activeTab === 'risk' && (
            <RiskAssessment riskTolerance={riskTolerance} />
          )}
          {activeTab === 'market' && (
            <MarketInsights />
          )}
        </div>
      </div>
    </main>
  );
}
