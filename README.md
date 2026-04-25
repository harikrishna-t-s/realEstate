# Real Estate Listings Website

A production-ready, static real estate listing website designed for Vercel deployment. This site showcases houses and land properties for sale with client-side filtering, sorting, and a responsive black-and-white design.

## Architecture

### Tech Stack
- **HTML5** - Semantic markup
- **CSS3** - Vanilla CSS with custom properties (no frameworks)
- **JavaScript (ES6 Modules)** - Modular, vanilla JavaScript (no frameworks)
- **JSON** - Static data storage (NoSQL-style)

### Design Principles
- **Static-only**: No backend, no server-side runtime
- **Mobile-first**: Responsive design for all screen sizes
- **Performance-optimized**: Lazy loading, efficient DOM updates
- **Modular architecture**: Clear separation of concerns
- **Black-and-white theme**: Minimal, professional aesthetic

## Project Structure

```
realEstate/
├── components/          # UI components
│   ├── propertyCard.js  # Property listing card component
│   ├── gallery.js       # Image gallery component
│   └── filterUI.js      # Filter sidebar component
├── data/                # Static JSON data
│   └── properties.json  # Property listings database
├── js/                  # Page-specific scripts
│   ├── main.js          # Homepage logic
│   └── propertyDetail.js # Property detail page logic
├── styles/              # CSS stylesheets
│   └── main.css         # Main stylesheet (black-white theme)
├── tests/               # Test suite
│   ├── filterTests.js   # Filter and sort tests
│   └── test.html        # Test runner HTML
├── utilities/           # Shared utility modules
│   ├── logger.js        # Structured logging
│   ├── dataLoader.js    # JSON data loading
│   ├── filter.js        # Client-side filtering
│   └── sort.js          # Client-side sorting
├── index.html           # Homepage (property listings)
├── property.html        # Property detail page
├── vercel.json          # Vercel deployment config
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Features

### Core Functionality
- **Property listing grid**: Display all properties in a responsive grid
- **Property detail pages**: Dynamic rendering via URL parameters
- **Client-side filtering**: Filter by type, price, location, bedrooms, status
- **Client-side sorting**: Sort by price, date, size, location
- **Image gallery**: Interactive gallery with thumbnails and navigation
- **Contact information**: Agent contact details per property

### Performance Optimizations
- Lazy loading for images
- Efficient DOM updates (no unnecessary reflows)
- Static JSON data loading (no API calls)
- CSS custom properties for theming
- Minimal JavaScript bundle size

### Data Structure
Properties are stored in `data/properties.json` with the following structure:
- Basic info (id, type, title, description, price)
- Location (city, state, address, zipCode)
- Specifications (bedrooms, bathrooms, squareFeet, lotSize, yearBuilt)
- Features array
- Images array
- Status (available/pending)
- Agent contact information

## Deployment Instructions

### Prerequisites
- Git installed
- Vercel account (free tier)
- GitHub, GitLab, or Bitbucket account

### Step 1: Prepare Your Repository

1. Initialize Git (if not already done):
```bash
git init
```

2. Add all files:
```bash
git add .
```

3. Commit changes:
```bash
git commit -m "Initial commit: Static real estate website"
```

4. Push to your preferred Git hosting service (GitHub, GitLab, or Bitbucket):
```bash
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Option A: Via Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your repository from GitHub/GitLab/Bitbucket
4. Vercel will automatically detect the static site configuration
5. Click "Deploy"

#### Option B: Via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy from project root:
```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? → Yes
   - Link to existing project? → No (or select existing)
   - Project name → Enter your preferred name
   - Directory → ./ (current directory)
   - Settings → Use defaults

5. Deploy to production:
```bash
vercel --prod
```

### Step 3: Verify Deployment

1. Visit the URL provided by Vercel
2. Test the homepage loads correctly
3. Test property detail pages (click on any property)
4. Test filters and sorting functionality
5. Test on mobile devices (responsive design)

### Step 4: Custom Domain (Optional)

1. In Vercel dashboard, go to project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed by Vercel

## Local Development

### Option 1: Simple HTTP Server

Using Python 3:
```bash
python -m http.server 8000
```

Using Node.js (http-server):
```bash
npx http-server -p 8000
```

Then visit: `http://localhost:8000`

### Option 2: VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Testing

Run the test suite to verify functionality:

1. Open `tests/test.html` in a browser
2. Tests will run automatically
3. Review test results in the browser console or on the page

Or run tests in browser console:
```javascript
// Open browser console and paste:
import('./tests/filterTests.js').then(module => {
  module.runAllTests();
});
```

## Adding New Properties

Edit `data/properties.json` to add new properties:

```json
{
  "properties": [
    {
      "id": "prop_007",
      "type": "house",
      "title": "Your Property Title",
      "description": "Property description...",
      "price": 350000,
      "location": {
        "city": "City Name",
        "state": "ST",
        "address": "123 Street Name",
        "zipCode": "12345"
      },
      "specs": {
        "bedrooms": 3,
        "bathrooms": 2,
        "squareFeet": 1800,
        "lotSize": 0.3,
        "yearBuilt": 2015
      },
      "features": [
        "Feature 1",
        "Feature 2"
      ],
      "images": [
        "images/prop_007_front.jpg",
        "images/prop_007_living.jpg"
      ],
      "status": "available",
      "listedDate": "2024-03-01",
      "agent": {
        "name": "Agent Name",
        "phone": "+1-555-0100",
        "email": "agent@example.com"
      }
    }
  ],
  "metadata": {
    "totalProperties": 7,
    "lastUpdated": "2024-03-01",
    "version": "1.0"
  }
}
```

**Important**: Add corresponding images to the `images/` directory.

## Image Management

1. Create an `images/` directory in the project root
2. Add property images with matching filenames from JSON
3. Recommended image specifications:
   - Format: JPG or WebP
   - Size: 1200x800px (16:10 aspect ratio)
   - File size: Under 500KB per image
   - Use a placeholder image (`images/placeholder.jpg`) for missing images

## Customization

### Styling
Edit `styles/main.css` to customize:
- Colors (modify CSS custom properties in `:root`)
- Spacing (adjust spacing variables)
- Typography (change font families and sizes)
- Layout (modify grid and flexbox properties)

### Functionality
Edit JavaScript modules in:
- `components/` - UI components
- `utilities/` - Shared utilities
- `js/` - Page-specific logic

## Performance Considerations

- All assets are served via Vercel CDN
- Images use lazy loading
- CSS is minified by Vercel automatically
- JavaScript modules are loaded on-demand
- No build step required (pure static)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Considerations

- No server-side code = reduced attack surface
- No user authentication required
- No sensitive data in JSON files
- HTTPS enforced by Vercel
- CSP headers can be added via Vercel config if needed

## Maintenance

### Regular Tasks
- Update property listings in JSON
- Add/remove images as needed
- Update agent contact information
- Review and update metadata

### Scaling
The JSON structure supports hundreds of listings. For thousands of listings, consider:
- Splitting JSON into multiple files by category
- Implementing pagination in JavaScript
- Adding search functionality

## Troubleshooting

### Images not loading
- Verify image paths in JSON match actual files
- Check image file permissions
- Ensure images are in the `images/` directory

### Filters not working
- Check browser console for errors
- Verify JSON structure is valid
- Ensure JavaScript modules are loading correctly

### Deployment issues
- Verify `vercel.json` is in project root
- Check Vercel deployment logs
- Ensure all files are committed to Git

## License

This project is provided as-is for real estate listing purposes.

## Support

For issues or questions, review the code comments and this README. All code follows strict production standards with structured logging for debugging.
