import React from 'react';
import { Link } from 'react-router-dom';

const CarCard = ({ car }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img src={car.image} alt={`${car.brand} ${car.model}`} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800">{car.brand} {car.model}</h3>
        <p className="text-sm text-gray-600 mb-2">{car.type}</p>
        <div className="flex justify-between items-center mb-2">
            <span className="text-primary-700 font-semibold">{car.priceRange}</span>
        </div>
        <div className="text-sm text-gray-500 mb-4 space-y-1">
             <p>⛽ {car.fuelType}</p>
             <p>🚀 {car.mileage}</p>
        </div>

        <Link
          to={`/cars/${car.id}`}
          className="block w-full text-center bg-primary-600 text-white py-2 rounded hover:bg-primary-700 transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
