import React from 'react';

const Card = ({ children, className = '', hover = false, padding = 'p-6' }) => {
  const hoverClasses = hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : '';
  
  return (
    <div className={`bg-white rounded-xl shadow-lg border border-gray-100 transition-all duration-300 ${hoverClasses} ${padding} ${className}`}>
      {children}
    </div>
  );
};

export default Card;