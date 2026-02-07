import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CarProvider } from './context/CarContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CarListing from './pages/CarListing';
import CarDetail from './pages/CarDetail';

function App() {
  return (
    <CarProvider>
      <Router>
        <div className="flex flex-col min-h-screen font-sans">
          <Navbar />
          <main className="flex-grow bg-gray-50">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cars" element={<CarListing />} />
              <Route path="/cars/:id" element={<CarDetail />} />
            </Routes>
          </main>
          <footer className="bg-gray-800 text-white text-center py-6">
            <p>&copy; {new Date().getFullYear()} CarInfo India. All rights reserved.</p>
          </footer>
        </div>
      </Router>
    </CarProvider>
  );
}

export default App;
