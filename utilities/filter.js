import { logger } from './logger.js';

export const filter = {
  byType: function(properties, type) {
    try {
      logger.log('Filtering by type', { type });
      if (!type) return properties;
      return properties.filter(prop => prop.type === type);
    } catch (error) {
      logger.error('Filter by type failed', { error: error.message });
      return properties;
    }
  },

  byPriceRange: function(properties, minPrice, maxPrice) {
    try {
      logger.log('Filtering by price range', { minPrice, maxPrice });
      return properties.filter(prop => {
        if (minPrice && prop.price < minPrice) return false;
        if (maxPrice && prop.price > maxPrice) return false;
        return true;
      });
    } catch (error) {
      logger.error('Filter by price range failed', { error: error.message });
      return properties;
    }
  },

  byLocation: function(properties, city) {
    try {
      logger.log('Filtering by location', { city });
      if (!city) return properties;
      return properties.filter(prop => 
        prop.location.city.toLowerCase() === city.toLowerCase()
      );
    } catch (error) {
      logger.error('Filter by location failed', { error: error.message });
      return properties;
    }
  },

  byBedrooms: function(properties, minBedrooms) {
    try {
      logger.log('Filtering by bedrooms', { minBedrooms });
      if (!minBedrooms) return properties;
      return properties.filter(prop => prop.specs.bedrooms >= minBedrooms);
    } catch (error) {
      logger.error('Filter by bedrooms failed', { error: error.message });
      return properties;
    }
  },

  byStatus: function(properties, status) {
    try {
      logger.log('Filtering by status', { status });
      if (!status) return properties;
      return properties.filter(prop => prop.status === status);
    } catch (error) {
      logger.error('Filter by status failed', { error: error.message });
      return properties;
    }
  },

  applyFilters: function(properties, filters) {
    try {
      logger.log('Applying multiple filters', { filters });
      let result = [...properties];
      
      if (filters.type) result = this.byType(result, filters.type);
      if (filters.minPrice || filters.maxPrice) {
        result = this.byPriceRange(result, filters.minPrice, filters.maxPrice);
      }
      if (filters.city) result = this.byLocation(result, filters.city);
      if (filters.minBedrooms) result = this.byBedrooms(result, filters.minBedrooms);
      if (filters.status) result = this.byStatus(result, filters.status);
      
      logger.log('Filters applied', { resultCount: result.length });
      return result;
    } catch (error) {
      logger.error('Apply filters failed', { error: error.message });
      return properties;
    }
  }
};
