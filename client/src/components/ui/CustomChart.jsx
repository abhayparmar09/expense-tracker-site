import React, { useEffect, useState, useRef } from 'react';
import { chartData } from '../../types';

const CustomChart = ({ data = chartData }) => {
  const [isVisible, setIsVisible] = useState(false);
  const chartRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (chartRef.current) {
      observer.observe(chartRef.current);
    }

    return () => observer.disconnect && observer.disconnect();
  }, []);

  const maxVal = Math.max(...data.map((d) => Math.max(d.expenses, d.income))) * 1.2;
  const height = 300;
  const width = 600;
  const padding = 40;
  const barWidth = 30;
  const gap = (width - padding * 2) / data.length;

  return (
    <div ref={chartRef} className="w-full overflow-hidden flex flex-col items-center">
      <svg 
        viewBox={`0 0 ${width} ${height}`} 
        className="w-full h-auto max-w-2xl overflow-visible"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {/* Grid Lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((tick, i) => (
          <g key={i}>
            <line
              x1={padding}
              y1={height - padding - (height - padding * 2) * tick}
              x2={width - padding}
              y2={height - padding - (height - padding * 2) * tick}
              stroke="#e5e7eb"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
            <text
                x={padding - 10}
                y={height - padding - (height - padding * 2) * tick + 4}
                textAnchor="end"
                fontSize="10"
                fill="#9CA3AF"
            >
                {Math.round(maxVal * tick)}
            </text>
          </g>
        ))}

        {/* Bars */}
        {data.map((d, i) => {
          const x = padding + i * gap + (gap - barWidth * 2) / 2;
          const incomeHeight = (d.income / maxVal) * (height - padding * 2);
          const expensesHeight = (d.expenses / maxVal) * (height - padding * 2);

          return (
            <g key={i} className="group">
              <rect x={x - 10} y={0} width={barWidth * 2 + 20} height={height} fill="transparent" className="peer z-10 cursor-pointer" />

              {i === 0 && (
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#A855F7" /><stop offset="100%" stopColor="#D8B4FE" /></linearGradient>
                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FB923C" /><stop offset="100%" stopColor="#FDBA74" /></linearGradient>
                </defs>
              )}

              <rect
                x={x}
                y={height - padding - incomeHeight}
                width={barWidth}
                height={isVisible ? incomeHeight : 0}
                fill="url(#incomeGradient)"
                rx="6"
                className="chart-bar opacity-90 group-hover:opacity-100"
                style={{ transitionDuration: '1000ms', transitionDelay: `${i * 100}ms` }}
              />

              <rect
                x={x + barWidth / 2} 
                y={height - padding - expensesHeight}
                width={barWidth}
                height={isVisible ? expensesHeight : 0}
                fill="url(#expenseGradient)"
                rx="6"
                className="chart-bar opacity-80 group-hover:opacity-100"
                style={{ transitionDuration: '1000ms', transitionDelay: `${i * 100 + 50}ms` }}
              />

              <text
                x={x + barWidth}
                y={height - 15}
                textAnchor="middle"
                fontSize="12"
                fontWeight="500"
                fill="#6B7280"
                className={`${isVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-700`}
                style={{ transitionDelay: `${i * 100 + 200}ms` }}
              >
                {d.month}
              </text>
              
              <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none transform -translate-y-2">
                 <rect x={x - 20} y={height - padding - Math.max(incomeHeight, expensesHeight) - 40} width="100" height="30" rx="8" fill="#1F2937" />
                 <text x={x + 30} y={height - padding - Math.max(incomeHeight, expensesHeight) - 20} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                    ₹{d.income} / ₹{d.expenses}
                 </text>
              </g>

            </g>
          );
        })}
      </svg>
      
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-4">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500"></div><span className="text-sm text-gray-500 font-medium">Income</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-400"></div><span className="text-sm text-gray-500 font-medium">Expenses</span></div>
      </div>
    </div>
  );
};

export default CustomChart;