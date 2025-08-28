// LocalStorage Clear Utility
// This script can be run in the browser console to clear any corrupted data

console.log('🔧 Real Estate Management - LocalStorage Clear Utility');
console.log('This will clear all stored data and refresh the application.');

// List all localStorage keys related to the app
const appKeys = [
  'properties',
  'owners', 
  'tenants',
  'payments',
  'ownerDistributions',
  'ownerWithdrawals',
  'ownerExpenses',
  'generalExpenses',
  'bankingTransactions',
  'taxPayments'
];

console.log('📋 Current localStorage contents:');
appKeys.forEach(key => {
  const data = localStorage.getItem(key);
  if (data) {
    try {
      const parsed = JSON.parse(data);
      console.log(`${key}:`, Array.isArray(parsed) ? `${parsed.length} items` : 'Object');
    } catch (e) {
      console.log(`${key}:`, 'CORRUPTED DATA');
    }
  } else {
    console.log(`${key}:`, 'Not found');
  }
});

// Function to clear all app data
function clearAllData() {
  console.log('🗑️ Clearing all localStorage data...');
  appKeys.forEach(key => {
    localStorage.removeItem(key);
  });
  console.log('✅ All data cleared!');
  console.log('🔄 Refreshing page...');
  window.location.reload();
}

// Function to clear specific item
function clearItem(key) {
  if (appKeys.includes(key)) {
    localStorage.removeItem(key);
    console.log(`✅ Cleared: ${key}`);
  } else {
    console.log(`❌ Key not found: ${key}`);
  }
}

// Function to initialize with sample data
function initSampleData() {
  console.log('📝 Initializing with sample data...');
  
  // Clear existing data first
  appKeys.forEach(key => localStorage.removeItem(key));
  
  // Add sample property
  const sampleProperty = {
    id: '1',
    name: 'عقار تجريبي',
    location: 'الرياض',
    type: 'سكني',
    rooms: 3,
    bathrooms: 2,
    area: 200,
    description: 'عقار تجريبي للاختبار',
    createdAt: new Date().toISOString()
  };
  
  localStorage.setItem('properties', JSON.stringify([sampleProperty]));
  localStorage.setItem('owners', JSON.stringify([]));
  localStorage.setItem('tenants', JSON.stringify([]));
  localStorage.setItem('payments', JSON.stringify([]));
  localStorage.setItem('ownerDistributions', JSON.stringify([]));
  localStorage.setItem('ownerWithdrawals', JSON.stringify([]));
  localStorage.setItem('ownerExpenses', JSON.stringify([]));
  localStorage.setItem('generalExpenses', JSON.stringify([]));
  localStorage.setItem('bankingTransactions', JSON.stringify([]));
  localStorage.setItem('taxPayments', JSON.stringify([]));
  
  console.log('✅ Sample data initialized!');
  window.location.reload();
}

// Make functions available globally
window.clearAllData = clearAllData;
window.clearItem = clearItem;
window.initSampleData = initSampleData;

console.log('📋 Available commands:');
console.log('- clearAllData() - Clear all localStorage data');
console.log('- clearItem(key) - Clear specific item');
console.log('- initSampleData() - Initialize with sample data');
console.log('');
console.log('💡 If you see a blank screen, try: clearAllData()');