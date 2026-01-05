import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const StatsCard = ({ title, value, icon: Icon, color, trend }) => {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
  };

  const colorStyles = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
    green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.2 }
      }}
      className={`bg-white rounded-2xl shadow-lg border ${colorStyles[color].border} p-6 relative overflow-hidden group cursor-pointer`}
    >
      {/* Background accent */}
      <div className={`absolute top-0 right-0 w-20 h-20 ${colorStyles[color].bg} rounded-full -translate-y-10 translate-x-10 opacity-50 group-hover:scale-150 transition-transform duration-300`} />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl ${colorStyles[color].bg} ${colorStyles[color].text}`}>
            <Icon size={24} />
          </div>
          {trend && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`flex items-center text-sm font-medium ${
                trend.isPositive ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {trend.isPositive ? <FiTrendingUp size={16} /> : <FiTrendingDown size={16} />}
              <span className="ml-1">{trend.value}%</span>
            </motion.div>
          )}
        </div>
        
        <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
        <motion.p 
          className="text-3xl font-bold text-gray-900"
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          {value}
        </motion.p>
        
        {/* Animated progress bar */}
        <motion.div 
          className="w-full bg-gray-200 rounded-full h-1 mt-3"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className={`h-1 rounded-full ${colorClasses[color]}`} style={{ width: '65%' }} />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StatsCard;