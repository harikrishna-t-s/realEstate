import { logger } from '../utilities/logger.js';

export const propertyCard = {
  create: function(property) {
    try {
      logger.log('Creating property card', { propertyId: property.id });
      
      const card = document.createElement('div');
      card.className = 'property-card';
      card.dataset.propertyId = property.id;
      
      const formattedPrice = this.formatPrice(property.price);
      const typeLabel = property.type.charAt(0).toUpperCase() + property.type.slice(1);
      const statusClass = property.status === 'available' ? 'available' : 'pending';
      
      card.innerHTML = `
        <div class="property-card-image">
          <img 
            src="${property.images[0]}" 
            alt="${property.title}"
            loading="lazy"
            onerror="this.src='images/placeholder.jpg'"
          />
          <span class="property-type-badge">${typeLabel}</span>
          <span class="property-status-badge ${statusClass}">${property.status}</span>
        </div>
        <div class="property-card-content">
          <h3 class="property-card-title">${property.title}</h3>
          <p class="property-card-price">${formattedPrice}</p>
          <p class="property-card-location">
            ${property.location.city}, ${property.location.state}
          </p>
          <div class="property-card-specs">
            ${property.specs.bedrooms > 0 ? `
              <span class="spec-item">
                <span class="spec-icon">🛏️</span>
                ${property.specs.bedrooms} bed
              </span>
            ` : ''}
            ${property.specs.bathrooms > 0 ? `
              <span class="spec-item">
                <span class="spec-icon">🚿</span>
                ${property.specs.bathrooms} bath
              </span>
            ` : ''}
            ${property.specs.squareFeet > 0 ? `
              <span class="spec-item">
                <span class="spec-icon">📐</span>
                ${property.specs.squareFeet.toLocaleString()} sqft
              </span>
            ` : ''}
            ${property.specs.lotSize > 0 ? `
              <span class="spec-item">
                <span class="spec-icon">🌳</span>
                ${property.specs.lotSize} acres
              </span>
            ` : ''}
          </div>
          <a href="property.html?id=${property.id}" class="property-card-link">
            View Details
          </a>
        </div>
      `;
      
      return card;
    } catch (error) {
      logger.error('Failed to create property card', { 
        propertyId: property.id, 
        error: error.message 
      });
      return null;
    }
  },

  formatPrice: function(price) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  }
};
