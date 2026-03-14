import React from 'react';

const Skeleton = () => {
  return (
    <div className="animate-pulse bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="aspect-3/2 bg-gray-200"></div>
      <div className="p-4 flex items-center justify-between">
        <div className="w-2/3 space-y-2">
          <div className="h-2 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  );
};

export default Skeleton;
