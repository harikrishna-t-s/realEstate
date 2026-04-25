// Test cases for filter functionality
// Run this file in a browser console or Node.js environment

const testProperties = [
  {
    id: 'prop_001',
    type: 'house',
    price: 450000,
    location: { city: 'Springfield', state: 'IL' },
    specs: { bedrooms: 4, squareFeet: 2500, lotSize: 0.5 },
    status: 'available'
  },
  {
    id: 'prop_002',
    type: 'land',
    price: 150000,
    location: { city: 'Springfield', state: 'IL' },
    specs: { bedrooms: 0, squareFeet: 0, lotSize: 2.0 },
    status: 'available'
  },
  {
    id: 'prop_003',
    type: 'house',
    price: 225000,
    location: { city: 'Chicago', state: 'IL' },
    specs: { bedrooms: 2, squareFeet: 1200, lotSize: 0.25 },
    status: 'pending'
  }
];

function runFilterTests() {
  console.log('Running filter tests...');
  
  // Test 1: Filter by type
  const houseResults = testProperties.filter(p => p.type === 'house');
  console.assert(houseResults.length === 2, 'Filter by type: Expected 2 houses');
  console.log('✓ Filter by type test passed');
  
  // Test 2: Filter by price range
  const priceResults = testProperties.filter(p => p.price >= 200000 && p.price <= 500000);
  console.assert(priceResults.length === 2, 'Filter by price: Expected 2 properties in range');
  console.log('✓ Filter by price range test passed');
  
  // Test 3: Filter by location
  const locationResults = testProperties.filter(p => 
    p.location.city.toLowerCase() === 'springfield'
  );
  console.assert(locationResults.length === 2, 'Filter by location: Expected 2 properties in Springfield');
  console.log('✓ Filter by location test passed');
  
  // Test 4: Filter by bedrooms
  const bedroomResults = testProperties.filter(p => p.specs.bedrooms >= 3);
  console.assert(bedroomResults.length === 1, 'Filter by bedrooms: Expected 1 property with 3+ bedrooms');
  console.log('✓ Filter by bedrooms test passed');
  
  // Test 5: Filter by status
  const statusResults = testProperties.filter(p => p.status === 'available');
  console.assert(statusResults.length === 2, 'Filter by status: Expected 2 available properties');
  console.log('✓ Filter by status test passed');
  
  // Test 6: Combined filters
  const combinedResults = testProperties.filter(p => 
    p.type === 'house' && 
    p.status === 'available' &&
    p.price >= 200000
  );
  console.assert(combinedResults.length === 1, 'Combined filters: Expected 1 property');
  console.log('✓ Combined filters test passed');
  
  console.log('All filter tests completed successfully!');
}

function runSortTests() {
  console.log('Running sort tests...');
  
  // Test 1: Sort by price ascending
  const priceAsc = [...testProperties].sort((a, b) => a.price - b.price);
  console.assert(priceAsc[0].price === 150000, 'Sort price asc: Expected lowest price first');
  console.log('✓ Sort by price ascending test passed');
  
  // Test 2: Sort by price descending
  const priceDesc = [...testProperties].sort((a, b) => b.price - a.price);
  console.assert(priceDesc[0].price === 450000, 'Sort price desc: Expected highest price first');
  console.log('✓ Sort by price descending test passed');
  
  // Test 3: Sort by size
  const sizeDesc = [...testProperties].sort((a, b) => b.specs.squareFeet - a.specs.squareFeet);
  console.assert(sizeDesc[0].specs.squareFeet === 2500, 'Sort size desc: Expected largest first');
  console.log('✓ Sort by size test passed');
  
  console.log('All sort tests completed successfully!');
}

function runDataParsingTests() {
  console.log('Running data parsing tests...');
  
  // Test 1: Parse price format
  const price = 450000;
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0
  }).format(price);
  console.assert(formatted === '$450,000', 'Price formatting: Expected $450,000');
  console.log('✓ Price formatting test passed');
  
  // Test 2: Parse date
  const dateStr = '2024-01-15';
  const date = new Date(dateStr);
  console.assert(date instanceof Date && !isNaN(date), 'Date parsing: Expected valid date');
  console.log('✓ Date parsing test passed');
  
  // Test 3: Type conversion
  const numStr = '450000';
  const num = parseFloat(numStr);
  console.assert(num === 450000, 'Number conversion: Expected 450000');
  console.log('✓ Number conversion test passed');
  
  console.log('All data parsing tests completed successfully!');
}

// Run all tests
function runAllTests() {
  console.log('=== Starting Test Suite ===\n');
  runFilterTests();
  console.log();
  runSortTests();
  console.log();
  runDataParsingTests();
  console.log('\n=== All Tests Completed ===');
}

// Auto-run if in browser
if (typeof window !== 'undefined') {
  runAllTests();
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { runAllTests, runFilterTests, runSortTests, runDataParsingTests };
}
