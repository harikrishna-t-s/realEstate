import { dataLoader } from '../utilities/dataLoader.js';
import { filter } from '../utilities/filter.js';
import { sort } from '../utilities/sort.js';
import { propertyCard } from '../components/propertyCard.js';
import { filterUI } from '../components/filterUI.js';
import { logger } from '../utilities/logger.js';

let allProperties = [];
let filteredProperties = [];

async function init() {
  try {
    logger.log('Initializing main page');
    
    allProperties = await dataLoader.loadProperties();
    filteredProperties = [...allProperties];
    
    filterUI.init(handleFilterChange);
    renderProperties(filteredProperties);
    
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', handleSortChange);
    }
    
    logger.log('Main page initialized', { totalProperties: allProperties.length });
  } catch (error) {
    logger.error('Failed to initialize main page', { error: error.message });
    showError('Failed to load properties. Please refresh the page.');
  }
}

function handleFilterChange(filters) {
  try {
    logger.log('Handling filter change', { filters });
    
    const parsedFilters = {
      type: filters.type,
      city: filters.city,
      minPrice: filters.minPrice ? parseFloat(filters.minPrice) : null,
      maxPrice: filters.maxPrice ? parseFloat(filters.maxPrice) : null,
      minBedrooms: filters.minBedrooms ? parseInt(filters.minBedrooms) : null,
      status: filters.status
    };
    
    filteredProperties = filter.applyFilters(allProperties, parsedFilters);
    
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      handleSortChange({ target: sortSelect });
    } else {
      renderProperties(filteredProperties);
    }
  } catch (error) {
    logger.error('Failed to handle filter change', { error: error.message });
  }
}

function handleSortChange(event) {
  try {
    const sortValue = event.target.value;
    logger.log('Handling sort change', { sortValue });
    
    const [sortBy, sortOrder] = sortValue.split('-');
    
    switch (sortBy) {
      case 'price':
        filteredProperties = sort.byPrice(filteredProperties, sortOrder);
        break;
      case 'date':
        filteredProperties = sort.byDate(filteredProperties, sortOrder);
        break;
      case 'size':
        filteredProperties = sort.bySize(filteredProperties, sortOrder);
        break;
      case 'location':
        filteredProperties = sort.byLocation(filteredProperties, sortOrder);
        break;
      default:
        logger.warn('Unknown sort option', { sortValue });
    }
    
    renderProperties(filteredProperties);
  } catch (error) {
    logger.error('Failed to handle sort change', { error: error.message });
  }
}

function renderProperties(properties) {
  try {
    const grid = document.getElementById('property-grid');
    const resultsCount = document.getElementById('results-count');
    
    if (!grid) {
      logger.warn('Property grid not found');
      return;
    }
    
    if (properties.length === 0) {
      grid.innerHTML = '<div class="no-results">No properties match your criteria.</div>';
      if (resultsCount) {
        resultsCount.textContent = '0 properties found';
      }
      return;
    }
    
    grid.innerHTML = '';
    
    properties.forEach(property => {
      const card = propertyCard.create(property);
      if (card) {
        grid.appendChild(card);
      }
    });
    
    if (resultsCount) {
      resultsCount.textContent = `${properties.length} propert${properties.length === 1 ? 'y' : 'ies'} found`;
    }
    
    logger.log('Properties rendered', { count: properties.length });
  } catch (error) {
    logger.error('Failed to render properties', { error: error.message });
  }
}

function showError(message) {
  const grid = document.getElementById('property-grid');
  if (grid) {
    grid.innerHTML = `<div class="error">${message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', init);
