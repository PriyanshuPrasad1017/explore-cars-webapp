import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import { useCars } from '../context/CarContext';
import CarCard from '../components/CarCard';

const Home = () => {
  const { allCars } = useCars();
  const featuredCars = allCars.slice(0, 3); // Display top 3 cars as featured

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-700 text-white py-20">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Find Your Dream Car</h1>
          <p className="text-xl mb-8 text-primary-100">Search from thousands of cars, check prices, and more.</p>
          <div className="flex justify-center">
             <SearchBar />
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mx-auto py-16 px-4">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Featured Cars</h2>
            <Link to="/cars" className="text-primary-600 font-semibold hover:underline">View All Cars →</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
