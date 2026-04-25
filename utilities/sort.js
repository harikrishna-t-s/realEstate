import { logger } from './logger.js';

export const sort = {
  byPrice: function(properties, order = 'asc') {
    try {
      logger.log('Sorting by price', { order });
      const sorted = [...properties].sort((a, b) => {
        return order === 'asc' ? a.price - b.price : b.price - a.price;
      });
      return sorted;
    } catch (error) {
      logger.error('Sort by price failed', { error: error.message });
      return properties;
    }
  },

  byDate: function(properties, order = 'desc') {
    try {
      logger.log('Sorting by date', { order });
      const sorted = [...properties].sort((a, b) => {
        const dateA = new Date(a.listedDate);
        const dateB = new Date(b.listedDate);
        return order === 'asc' ? dateA - dateB : dateB - dateA;
      });
      return sorted;
    } catch (error) {
      logger.error('Sort by date failed', { error: error.message });
      return properties;
    }
  },

  bySize: function(properties, order = 'desc') {
    try {
      logger.log('Sorting by size', { order });
      const sorted = [...properties].sort((a, b) => {
        return order === 'asc' 
          ? a.specs.squareFeet - b.specs.squareFeet 
          : b.specs.squareFeet - a.specs.squareFeet;
      });
      return sorted;
    } catch (error) {
      logger.error('Sort by size failed', { error: error.message });
      return properties;
    }
  },

  byLocation: function(properties, order = 'asc') {
    try {
      logger.log('Sorting by location', { order });
      const sorted = [...properties].sort((a, b) => {
        const locA = `${a.location.city}, ${a.location.state}`;
        const locB = `${b.location.city}, ${b.location.state}`;
        return order === 'asc' 
          ? locA.localeCompare(locB) 
          : locB.localeCompare(locA);
      });
      return sorted;
    } catch (error) {
      logger.error('Sort by location failed', { error: error.message });
      return properties;
    }
  }
};
