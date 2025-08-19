import React from 'react';
import { Link } from 'react-router-dom';
import ProviderCard from '../ProviderCard';

const TopRatedProviders = ({ providers }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Top Rated Providers</h2>
        <Link
          to="/providers/top-rated"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          View All
        </Link>
      </div>

      {providers && providers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3)
            .map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
        </div>
      ) : (
        <div className="text-center py-6">
          <p className="text-gray-500">No providers available</p>
          <Link
            to="/providers"
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Find Providers
          </Link>
        </div>
      )}
    </div>
  );
};

export default TopRatedProviders; 