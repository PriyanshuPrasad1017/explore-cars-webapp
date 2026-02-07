import React from 'react';
import { useCars } from '../context/CarContext';
import CarCard from '../components/CarCard';
import SearchBar from '../components/SearchBar';

const CarListing = () => {
  const { cars } = useCars();

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Find the Right Car</h1>
        <div className="flex justify-center">
            <SearchBar />
        </div>
      </div>

      {cars.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-gray-600">No cars found matching your criteria.</h2>
          <p className="text-gray-500 mt-2">Try searching for something else.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CarListing;
