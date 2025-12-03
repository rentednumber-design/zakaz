import React from 'react';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

export default LoadingSpinner;
