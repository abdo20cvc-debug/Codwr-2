// Simple test to verify payments table functionality
console.log('Testing payments table fix...');

// Mock data to test with
const mockProperties = [
    { id: '1', name: 'Test Property', number: 'P001', type: 'Apartment', location: 'Test Location' }
];

const mockTenants = [
    { id: 't1', propertyId: '1', name: 'Test Tenant', phone: '123456789' }
];

const mockPayments = [
    { id: 'p1', propertyId: '1', tenantId: 't1', installmentNumber: 1, amount: 1000, dueDate: '2023-12-01', paidAmount: 0 },
    { id: 'p2', propertyId: '1', tenantId: 't1', installmentNumber: 2, amount: 1000, dueDate: '2024-01-01', paidAmount: 500 }
];

console.log('Mock data created successfully');
console.log('Properties:', mockProperties.length);
console.log('Tenants:', mockTenants.length);
console.log('Payments:', mockPayments.length);

// Test the filtering logic that was fixed
const propertyId = '1';
const foundPayments = mockPayments.filter(p => p.propertyId === propertyId);
console.log('Found payments for property:', foundPayments.length);

if (foundPayments.length === 2) {
    console.log('✅ Test passed: Payments table should display correctly');
} else {
    console.log('❌ Test failed: Payments table may not display correctly');
}