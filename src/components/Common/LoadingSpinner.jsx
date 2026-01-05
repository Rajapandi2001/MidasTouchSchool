import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ 
  size = 'medium', 
  color = 'blue', 
  className = '',
  text = '',
  type = 'spinner'
}) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const colorClasses = {
    blue: 'border-blue-500',
    green: 'border-green-500',
    purple: 'border-purple-500',
    white: 'border-white',
    gray: 'border-gray-400'
  };

  const Spinner = () => (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className={`${sizeClasses[size]} border-4 ${colorClasses[color]} border-t-transparent rounded-full ${className}`}
    />
  );

  const Pulse = () => (
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      className={`${sizeClasses[size]} bg-gradient-to-r from-blue-500 to-purple-500 rounded-full ${className}`}
    />
  );

  const Bounce = () => (
    <div className="flex space-x-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -10, 0] }}
          transition={{ 
            duration: 0.6, 
            repeat: Infinity, 
            delay: i * 0.1,
            ease: "easeInOut"
          }}
          className={`w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full ${className}`}
        />
      ))}
    </div>
  );

  const Wave = () => (
    <div className="flex space-x-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          animate={{ scaleY: [1, 1.5, 1] }}
          transition={{ 
            duration: 0.8, 
            repeat: Infinity, 
            delay: i * 0.1,
            ease: "easeInOut"
          }}
          className="w-1 h-4 bg-gradient-to-b from-blue-400 to-purple-500 rounded-full"
        />
      ))}
    </div>
  );

  const renderLoader = () => {
    switch (type) {
      case 'pulse': return <Pulse />;
      case 'bounce': return <Bounce />;
      case 'wave': return <Wave />;
      default: return <Spinner />;
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center ${text ? 'space-y-3' : ''}`}>
      {renderLoader()}
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-sm font-medium"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
};

export default LoadingSpinner;