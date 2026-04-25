import { dataLoader } from '../utilities/dataLoader.js';
import { gallery } from '../components/gallery.js';
import { logger } from '../utilities/logger.js';

async function init() {
  try {
    logger.log('Initializing property detail page');
    
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id');
    
    if (!propertyId) {
      logger.error('No property ID provided');
      showError('Property not found. Please return to the listings page.');
      return;
    }
    
    const property = await dataLoader.getPropertyById(propertyId);
    
    if (!property) {
      logger.error('Property not found', { propertyId });
      showError('Property not found. Please return to the listings page.');
      return;
    }
    
    renderPropertyDetail(property);
    gallery.init(property.images);
    
    logger.log('Property detail page initialized', { propertyId });
  } catch (error) {
    logger.error('Failed to initialize property detail page', { error: error.message });
    showError('Failed to load property details. Please refresh the page.');
  }
}

function renderPropertyDetail(property) {
  try {
    const container = document.getElementById('property-detail');
    if (!container) {
      logger.warn('Property detail container not found');
      return;
    }
    
    const formattedPrice = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(property.price);
    
    const typeLabel = property.type.charAt(0).toUpperCase() + property.type.slice(1);
    const statusClass = property.status === 'available' ? 'available' : 'pending';
    
    container.innerHTML = `
      <div class="property-detail-header">
        <h1 class="property-detail-title">${property.title}</h1>
        <p class="property-detail-price">${formattedPrice}</p>
        <div class="property-detail-badges">
          <span class="badge type-badge">${typeLabel}</span>
          <span class="badge status-badge ${statusClass}">${property.status}</span>
        </div>
      </div>

      <div id="gallery-container" class="gallery-container"></div>

      <div class="property-detail-content">
        <div class="property-detail-info">
          <section class="info-section">
            <h2>Description</h2>
            <p class="description">${property.description}</p>
          </section>

          <section class="info-section">
            <h2>Location</h2>
            <p class="location">
              ${property.location.address}<br>
              ${property.location.city}, ${property.location.state} ${property.location.zipCode}
            </p>
          </section>

          <section class="info-section">
            <h2>Specifications</h2>
            <div class="specs-grid">
              ${property.specs.bedrooms > 0 ? `
                <div class="spec-item">
                  <span class="spec-label">Bedrooms:</span>
                  <span class="spec-value">${property.specs.bedrooms}</span>
                </div>
              ` : ''}
              ${property.specs.bathrooms > 0 ? `
                <div class="spec-item">
                  <span class="spec-label">Bathrooms:</span>
                  <span class="spec-value">${property.specs.bathrooms}</span>
                </div>
              ` : ''}
              ${property.specs.squareFeet > 0 ? `
                <div class="spec-item">
                  <span class="spec-label">Square Feet:</span>
                  <span class="spec-value">${property.specs.squareFeet.toLocaleString()}</span>
                </div>
              ` : ''}
              ${property.specs.lotSize > 0 ? `
                <div class="spec-item">
                  <span class="spec-label">Lot Size:</span>
                  <span class="spec-value">${property.specs.lotSize} acres</span>
                </div>
              ` : ''}
              ${property.specs.yearBuilt ? `
                <div class="spec-item">
                  <span class="spec-label">Year Built:</span>
                  <span class="spec-value">${property.specs.yearBuilt}</span>
                </div>
              ` : ''}
            </div>
          </section>

          <section class="info-section">
            <h2>Features</h2>
            <ul class="features-list">
              ${property.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
          </section>

          <section class="info-section">
            <h2>Contact Agent</h2>
            <div class="agent-contact">
              <p class="agent-name">${property.agent.name}</p>
              <a href="tel:${property.agent.phone}" class="contact-link">${property.agent.phone}</a>
              <a href="mailto:${property.agent.email}" class="contact-link">${property.agent.email}</a>
            </div>
          </section>
        </div>
      </div>
    `;
    
    logger.log('Property detail rendered', { propertyId: property.id });
  } catch (error) {
    logger.error('Failed to render property detail', { error: error.message });
  }
}

function showError(message) {
  const container = document.getElementById('property-detail');
  if (container) {
    container.innerHTML = `<div class="error">${message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', init);
