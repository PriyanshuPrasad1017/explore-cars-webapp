import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCars } from '../context/CarContext';
import LeadForm from '../components/LeadForm';

const CarDetail = () => {
  const { id } = useParams();
  const { getCarById } = useCars();
  const [car, setCar] = useState(null);

  useEffect(() => {
    const foundCar = getCarById(id);
    setCar(foundCar);
  }, [id, getCarById]);

  if (!car) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-500">
        <Link to="/" className="hover:text-primary-600">Home</Link> &gt;
        <Link to="/cars" className="hover:text-primary-600 ml-1">Cars</Link> &gt;
        <span className="ml-1 text-gray-800">{car.brand} {car.model}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Image and Specs */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img src={car.image} alt={`${car.brand} ${car.model}`} className="w-full h-auto object-cover" />
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{car.brand} {car.model}</h1>
            <p className="text-2xl text-primary-600 font-bold mb-6">{car.priceRange}</p>

            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Key Specifications</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-500">Mileage</p>
                <p className="font-semibold text-gray-800">{car.mileage}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-500">Fuel Type</p>
                <p className="font-semibold text-gray-800">{car.fuelType}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-500">Engine</p>
                <p className="font-semibold text-gray-800">{car.specs.engine}</p>
              </div>
               <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-500">Power</p>
                <p className="font-semibold text-gray-800">{car.specs.power}</p>
              </div>
               <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-500">Seating Capacity</p>
                <p className="font-semibold text-gray-800">{car.specs.seating}</p>
              </div>
               <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-500">Body Type</p>
                <p className="font-semibold text-gray-800">{car.type}</p>
              </div>
            </div>
          </div>

           <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Variants</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Variant</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price (Ex-Showroom)</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fuel</th>
                             <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transmission</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {car.variants.map((variant, idx) => (
                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-gray-900">{variant.name}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{variant.price}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{variant.fuel}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{variant.transmission}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>

        </div>

        {/* Right Column: Lead Form */}
        <div className="lg:col-span-1">
          <div className="sticky top-4">
             <LeadForm carModel={`${car.brand} ${car.model}`} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
