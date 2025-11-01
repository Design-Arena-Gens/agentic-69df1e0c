'use client';

interface RiskAssessmentProps {
  riskTolerance: string;
}

export default function RiskAssessment({ riskTolerance }: RiskAssessmentProps) {
  const riskMetrics = riskTolerance === 'aggressive'
    ? {
        score: 8.5,
        volatility: 'High (18-25% annual)',
        maxDrawdown: '-25% to -35%',
        recoveryTime: '12-18 months',
        timeHorizon: '10+ years',
        stressTest: 'Portfolio may decline 30-40% in severe market downturns',
        recommendation: 'This aggressive strategy is suitable for investors with long time horizons who can tolerate significant short-term volatility.',
      }
    : riskTolerance === 'conservative'
    ? {
        score: 3.2,
        volatility: 'Low (4-8% annual)',
        maxDrawdown: '-5% to -10%',
        recoveryTime: '3-6 months',
        timeHorizon: '1-5 years',
        stressTest: 'Portfolio designed to preserve capital with minimal drawdowns of 8-12% in severe scenarios',
        recommendation: 'Conservative approach prioritizes capital preservation with lower but more stable returns.',
      }
    : {
        score: 5.5,
        volatility: 'Moderate (10-15% annual)',
        maxDrawdown: '-12% to -18%',
        recoveryTime: '6-12 months',
        timeHorizon: '5-10 years',
        stressTest: 'Portfolio may decline 15-20% in severe market conditions but recovers relatively quickly',
        recommendation: 'Balanced approach offering growth potential while managing downside risk.',
      };

  const riskFactors = [
    {
      factor: 'Market Risk',
      level: riskTolerance === 'aggressive' ? 85 : riskTolerance === 'conservative' ? 35 : 60,
      description: 'Exposure to overall market movements',
    },
    {
      factor: 'Concentration Risk',
      level: riskTolerance === 'aggressive' ? 65 : riskTolerance === 'conservative' ? 25 : 40,
      description: 'Risk from asset allocation concentration',
    },
    {
      factor: 'Interest Rate Risk',
      level: riskTolerance === 'aggressive' ? 40 : riskTolerance === 'conservative' ? 70 : 55,
      description: 'Sensitivity to interest rate changes',
    },
    {
      factor: 'Currency Risk',
      level: riskTolerance === 'aggressive' ? 50 : riskTolerance === 'conservative' ? 20 : 35,
      description: 'Exposure to foreign currency fluctuations',
    },
    {
      factor: 'Liquidity Risk',
      level: riskTolerance === 'aggressive' ? 45 : riskTolerance === 'conservative' ? 15 : 30,
      description: 'Risk of difficulty selling assets quickly',
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Risk Assessment Analysis</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Risk Profile</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Overall Risk Score</span>
                <span className="text-white font-bold">{riskMetrics.score}/10</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    riskTolerance === 'aggressive' ? 'bg-red-500' :
                    riskTolerance === 'conservative' ? 'bg-emerald-500' :
                    'bg-yellow-500'
                  }`}
                  style={{ width: `${(riskMetrics.score / 10) * 100}%` }}
                />
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-400 text-sm">Volatility</span>
                <span className="text-white text-sm font-medium">{riskMetrics.volatility}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-400 text-sm">Max Drawdown</span>
                <span className="text-white text-sm font-medium">{riskMetrics.maxDrawdown}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-400 text-sm">Recovery Time</span>
                <span className="text-white text-sm font-medium">{riskMetrics.recoveryTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">Time Horizon</span>
                <span className="text-white text-sm font-medium">{riskMetrics.timeHorizon}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Risk Factors</h3>
          <div className="space-y-4">
            {riskFactors.map((factor, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300 text-sm">{factor.factor}</span>
                  <span className="text-white text-sm font-medium">{factor.level}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 mb-1">
                  <div
                    className={`h-2 rounded-full ${
                      factor.level > 70 ? 'bg-red-500' :
                      factor.level > 40 ? 'bg-yellow-500' :
                      'bg-emerald-500'
                    }`}
                    style={{ width: `${factor.level}%` }}
                  />
                </div>
                <p className="text-gray-500 text-xs">{factor.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl p-6 border border-orange-500/30 mb-6">
        <h3 className="text-white font-semibold mb-2 flex items-center">
          <span className="text-2xl mr-2">⚠️</span>
          Stress Test Scenario
        </h3>
        <p className="text-gray-300 text-sm">{riskMetrics.stressTest}</p>
      </div>

      <div className="bg-blue-500/20 rounded-xl p-6 border border-blue-500/30">
        <h3 className="text-white font-semibold mb-2 flex items-center">
          <span className="text-2xl mr-2">💡</span>
          Agent Recommendation
        </h3>
        <p className="text-gray-300 text-sm mb-4">{riskMetrics.recommendation}</p>

        <div className="mt-4 space-y-2">
          <h4 className="text-white font-medium text-sm">Risk Mitigation Strategies:</h4>
          <ul className="text-gray-300 text-sm space-y-1 ml-4">
            <li>• Regular portfolio rebalancing to maintain target allocations</li>
            <li>• Dollar-cost averaging for new investments</li>
            <li>• Maintain emergency fund equal to 6 months of expenses</li>
            <li>• Review and adjust strategy annually or after major life events</li>
            {riskTolerance === 'aggressive' && <li>• Consider hedging strategies during market peaks</li>}
            {riskTolerance === 'conservative' && <li>• Focus on high-quality bonds and dividend stocks</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
