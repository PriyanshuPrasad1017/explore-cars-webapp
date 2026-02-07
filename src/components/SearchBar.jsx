import React, { useState } from 'react';
import { useCars } from '../context/CarContext';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [term, setTerm] = useState('');
  const { searchCars } = useCars();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    searchCars(term);
    navigate('/cars');
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 w-full max-w-2xl mx-auto bg-white p-4 rounded-lg shadow-md">
      <input
        type="text"
        placeholder="Search by brand, model, type (e.g., SUV, Tata)..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="flex-grow p-3 border border-gray-300 rounded focus:outline-none focus:border-primary-500"
      />
      <button
        type="submit"
        className="bg-primary-600 text-white px-6 py-3 rounded hover:bg-primary-700 transition-colors font-semibold"
      >
        Find Cars
      </button>
    </form>
  );
};

export default SearchBar;
