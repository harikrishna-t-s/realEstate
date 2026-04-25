import { logger } from '../utilities/logger.js';

export const filterUI = {
  currentFilters: {
    type: '',
    minPrice: '',
    maxPrice: '',
    city: '',
    minBedrooms: '',
    status: ''
  },

  init: function(onFilterChange) {
    try {
      logger.log('Initializing filter UI');
      this.onFilterChange = onFilterChange;
      this.render();
      this.attachEventListeners();
    } catch (error) {
      logger.error('Failed to initialize filter UI', { error: error.message });
    }
  },

  render: function() {
    try {
      const container = document.getElementById('filter-container');
      if (!container) {
        logger.warn('Filter container not found');
        return;
      }

      container.innerHTML = `
        <div class="filter-section">
          <h3 class="filter-title">Filters</h3>
          
          <div class="filter-group">
            <label for="filter-type">Property Type</label>
            <select id="filter-type" class="filter-select">
              <option value="">All Types</option>
              <option value="house">House</option>
              <option value="land">Land</option>
            </select>
          </div>

          <div class="filter-group">
            <label for="filter-status">Status</label>
            <select id="filter-status" class="filter-select">
              <option value="">All Status</option>
              <option value="available">Available</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <div class="filter-group">
            <label for="filter-city">City</label>
            <input 
              type="text" 
              id="filter-city" 
              class="filter-input" 
              placeholder="Enter city"
            />
          </div>

          <div class="filter-group">
            <label for="filter-min-price">Min Price</label>
            <input 
              type="number" 
              id="filter-min-price" 
              class="filter-input" 
              placeholder="No minimum"
              min="0"
            />
          </div>

          <div class="filter-group">
            <label for="filter-max-price">Max Price</label>
            <input 
              type="number" 
              id="filter-max-price" 
              class="filter-input" 
              placeholder="No maximum"
              min="0"
            />
          </div>

          <div class="filter-group">
            <label for="filter-bedrooms">Min Bedrooms</label>
            <input 
              type="number" 
              id="filter-bedrooms" 
              class="filter-input" 
              placeholder="Any"
              min="0"
            />
          </div>

          <div class="filter-actions">
            <button id="apply-filters" class="btn btn-primary">Apply Filters</button>
            <button id="reset-filters" class="btn btn-secondary">Reset</button>
          </div>
        </div>
      `;
    } catch (error) {
      logger.error('Failed to render filter UI', { error: error.message });
    }
  },

  attachEventListeners: function() {
    try {
      const applyBtn = document.getElementById('apply-filters');
      const resetBtn = document.getElementById('reset-filters');

      if (applyBtn) {
        applyBtn.addEventListener('click', () => this.applyFilters());
      }
      if (resetBtn) {
        resetBtn.addEventListener('click', () => this.resetFilters());
      }
    } catch (error) {
      logger.error('Failed to attach filter event listeners', { error: error.message });
    }
  },

  applyFilters: function() {
    try {
      this.currentFilters = {
        type: document.getElementById('filter-type').value,
        status: document.getElementById('filter-status').value,
        city: document.getElementById('filter-city').value,
        minPrice: document.getElementById('filter-min-price').value,
        maxPrice: document.getElementById('filter-max-price').value,
        minBedrooms: document.getElementById('filter-bedrooms').value
      };

      logger.log('Filters applied', this.currentFilters);
      
      if (this.onFilterChange) {
        this.onFilterChange(this.currentFilters);
      }
    } catch (error) {
      logger.error('Failed to apply filters', { error: error.message });
    }
  },

  resetFilters: function() {
    try {
      document.getElementById('filter-type').value = '';
      document.getElementById('filter-status').value = '';
      document.getElementById('filter-city').value = '';
      document.getElementById('filter-min-price').value = '';
      document.getElementById('filter-max-price').value = '';
      document.getElementById('filter-bedrooms').value = '';

      this.currentFilters = {
        type: '',
        minPrice: '',
        maxPrice: '',
        city: '',
        minBedrooms: '',
        status: ''
      };

      logger.log('Filters reset');
      
      if (this.onFilterChange) {
        this.onFilterChange(this.currentFilters);
      }
    } catch (error) {
      logger.error('Failed to reset filters', { error: error.message });
    }
  }
};
