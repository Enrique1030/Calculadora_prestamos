
import React from 'react';
import { CalculationResult } from '../types';
import { CreditCard, ArrowDown, TrendingDown, PiggyBank } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
  result: CalculationResult;
}

export const SummaryCard: React.FC<Props> = ({ result }) => {
  const { summary } = result;

  const chartData = [
    { name: 'Capital', value: result.schedule.reduce((acc, row) => acc + row.amortization, 0) },
    { name: 'Interés', value: summary.totalInterest },
    { name: 'Seguros/Com', value: result.schedule.reduce((acc, row) => acc + row.insurance + row.fee, 0) },
  ];

  const COLORS = ['#0ea5e9', '#f97316', '#94a3b8'];

  // Check if quota has changed significantly
  const quotaChanged = Math.abs(summary.firstPayment - summary.regularPayment) > 1;
  const hasSavings = summary.totalSavings && summary.totalSavings > 0;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6 space-y-6">
      {/* Top Section: Quota Display */}
      <div className="flex justify-between items-start">
        <div>
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">
                {quotaChanged ? 'Cuota (Inicial vs Nueva)' : 'Cuota Estimada'}
            </p>
            
            <div className="flex items-baseline gap-2 flex-wrap">
                {quotaChanged && (
                    <>
                        <span className="text-lg font-bold text-gray-400 line-through">
                            {summary.firstPayment.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                        </span>
                        <ArrowDown className="w-4 h-4 text-green-500" />
                    </>
                )}
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
                    {summary.regularPayment.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    <span className="text-base font-normal text-gray-400 ml-1">/mes</span>
                </h1>
            </div>
        </div>
        <div className="bg-brand-50 p-2 rounded-lg">
            <CreditCard className="w-6 h-6 text-brand-600" />
        </div>
      </div>

      {/* Comparison Section (Only visible if there are savings) */}
      {hasSavings && (
        <div className="bg-green-50 rounded-xl p-4 border border-green-100">
             <div className="flex items-center gap-2 mb-3">
                 <PiggyBank className="w-5 h-5 text-green-600" />
                 <h3 className="font-bold text-green-800 text-sm uppercase">Análisis de Ahorro</h3>
             </div>
             
             <div className="space-y-2">
                 <div className="flex justify-between text-xs text-gray-600">
                     <span>Pago Total (Original):</span>
                     <span className="font-medium line-through decoration-red-400">
                         {summary.originalTotalPayment?.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                     </span>
                 </div>
                 <div className="flex justify-between text-xs text-slate-800">
                     <span>Pago Total (Con Abono):</span>
                     <span className="font-bold">
                         {summary.totalPayment.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                     </span>
                 </div>
                 <div className="pt-2 border-t border-green-200 mt-2 flex justify-between items-center">
                     <span className="text-sm font-bold text-green-700">¡Tu Ahorro!</span>
                     <span className="text-lg font-black text-green-600">
                         {summary.totalSavings?.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                     </span>
                 </div>
             </div>
        </div>
      )}

      {/* Charts & Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-1 h-24 relative">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={25}
                    outerRadius={40}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <span className="text-[10px] text-gray-400 font-bold">Total</span>
              </div>
        </div>
        
        <div className="col-span-1 flex flex-col justify-center gap-2">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                <span className="text-xs text-gray-500">TEA: <span className="text-slate-900 font-bold">{(summary.annualRate * 100).toFixed(2)}%</span></span>
            </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <span className="text-xs text-gray-500">TEM: <span className="text-slate-900 font-bold">{(summary.monthlyRate * 100).toFixed(2)}%</span></span>
            </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                <span className="text-xs text-gray-500">Int. Total: <span className="text-slate-900 font-bold">${(summary.totalInterest).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span></span>
            </div>
        </div>
      </div>
    </div>
  );
};
