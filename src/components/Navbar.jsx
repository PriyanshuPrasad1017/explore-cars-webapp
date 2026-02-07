import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-primary-600 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-bold">
          CarInfo India
        </Link>
        <div className="space-x-4">
          <Link to="/" className="text-white hover:text-primary-200">Home</Link>
          <Link to="/cars" className="text-white hover:text-primary-200">All Cars</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
