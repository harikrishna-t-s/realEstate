import { logger } from '../utilities/logger.js';

export const gallery = {
  currentIndex: 0,
  images: [],
  
  init: function(images) {
    try {
      logger.log('Initializing gallery', { imageCount: images.length });
      this.images = images;
      this.currentIndex = 0;
      this.render();
    } catch (error) {
      logger.error('Failed to initialize gallery', { error: error.message });
    }
  },

  render: function() {
    try {
      const container = document.getElementById('gallery-container');
      if (!container) {
        logger.warn('Gallery container not found');
        return;
      }

      container.innerHTML = `
        <div class="gallery-main">
          <img 
            id="gallery-main-image" 
            src="${this.images[this.currentIndex]}" 
            alt="Property image"
            loading="lazy"
          />
          <button 
            class="gallery-nav gallery-prev" 
            id="gallery-prev"
            aria-label="Previous image"
            ${this.images.length <= 1 ? 'disabled' : ''}
          >
            ‹
          </button>
          <button 
            class="gallery-nav gallery-next" 
            id="gallery-next"
            aria-label="Next image"
            ${this.images.length <= 1 ? 'disabled' : ''}
          >
            ›
          </button>
        </div>
        <div class="gallery-thumbnails">
          ${this.images.map((img, index) => `
            <button 
              class="gallery-thumbnail ${index === this.currentIndex ? 'active' : ''}"
              data-index="${index}"
              aria-label="View image ${index + 1}"
            >
              <img src="${img}" alt="Thumbnail ${index + 1}" loading="lazy" />
            </button>
          `).join('')}
        </div>
      `;

      this.attachEventListeners();
    } catch (error) {
      logger.error('Failed to render gallery', { error: error.message });
    }
  },

  attachEventListeners: function() {
    try {
      const prevBtn = document.getElementById('gallery-prev');
      const nextBtn = document.getElementById('gallery-next');
      const thumbnails = document.querySelectorAll('.gallery-thumbnail');

      if (prevBtn) {
        prevBtn.addEventListener('click', () => this.showPrevious());
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => this.showNext());
      }

      thumbnails.forEach(thumb => {
        thumb.addEventListener('click', (e) => {
          const index = parseInt(e.currentTarget.dataset.index);
          this.showImage(index);
        });
      });
    } catch (error) {
      logger.error('Failed to attach gallery event listeners', { error: error.message });
    }
  },

  showNext: function() {
    if (this.currentIndex < this.images.length - 1) {
      this.showImage(this.currentIndex + 1);
    }
  },

  showPrevious: function() {
    if (this.currentIndex > 0) {
      this.showImage(this.currentIndex - 1);
    }
  },

  showImage: function(index) {
    try {
      if (index < 0 || index >= this.images.length) return;
      
      this.currentIndex = index;
      const mainImage = document.getElementById('gallery-main-image');
      const thumbnails = document.querySelectorAll('.gallery-thumbnail');
      
      if (mainImage) {
        mainImage.src = this.images[index];
      }
      
      thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
      });
      
      logger.log('Gallery image changed', { index });
    } catch (error) {
      logger.error('Failed to show gallery image', { index, error: error.message });
    }
  }
};
