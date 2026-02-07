import { createContext, useContext, useState } from 'react';
import { cars as initialCars } from '../data/cars';

const CarContext = createContext();

export const useCars = () => {
    return useContext(CarContext);
};

export const CarProvider = ({ children }) => {
  const [cars, setCars] = useState(initialCars);
  const [filteredCars, setFilteredCars] = useState(initialCars);

  const searchCars = (searchTerm) => {
    if (!searchTerm) {
      setFilteredCars(initialCars);
      return;
    }
    const term = searchTerm.toLowerCase();
    const result = initialCars.filter(car =>
        car.brand.toLowerCase().includes(term) ||
        car.model.toLowerCase().includes(term) ||
        car.type.toLowerCase().includes(term) ||
        car.priceRange.toLowerCase().includes(term)
    );
    setFilteredCars(result);
  };

  const getCarById = (id) => {
    return cars.find(car => car.id === parseInt(id));
  };

  return (
    <CarContext.Provider value={{ cars: filteredCars, allCars: cars, searchCars, getCarById }}>
      {children}
    </CarContext.Provider>
  );
};

export default CarContext;
