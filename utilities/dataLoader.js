import { logger } from './logger.js';

export const dataLoader = {
  loadProperties: async function() {
    try {
      logger.log('Loading properties data');
      const response = await fetch('data/properties.json');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      logger.log('Properties loaded successfully', { count: data.properties.length });
      return data.properties;
    } catch (error) {
      logger.error('Failed to load properties', { error: error.message });
      return [];
    }
  },

  getPropertyById: async function(propertyId) {
    try {
      logger.log('Loading property by ID', { propertyId });
      const properties = await this.loadProperties();
      const property = properties.find(prop => prop.id === propertyId);
      
      if (property) {
        logger.log('Property found', { propertyId });
      } else {
        logger.warn('Property not found', { propertyId });
      }
      
      return property;
    } catch (error) {
      logger.error('Failed to load property', { propertyId, error: error.message });
      return null;
    }
  }
};
