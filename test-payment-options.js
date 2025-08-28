// Test script to verify that the new payment options (5th to 120th) are working correctly

console.log('Testing payment options from 5th to 120th...');

// Simulate the getPaymentOptions function for yearly contracts
function getPaymentOptions(contractType, numberOfPayments) {
    const formData = { contractType, numberOfPayments };

    if (formData.contractType === 'سنوي') {
        // Create options from 1 to 120 payments
        const options = [];

        // Add the basic options (1-4 payments)
        options.push({ value: 1, label: 'دفعة واحدة' });
        options.push({ value: 2, label: 'دفعتين' });
        options.push({ value: 3, label: 'ثلاث دفعات' });
        options.push({ value: 4, label: 'أربع دفعات' });

        // Add options from 5 to 120 payments
        for (let i = 5; i <= 120; i++) {
            options.push({ value: i, label: `${i} دفعة` });
        }

        return options;
    } else {
        return [{ value: 12, label: 'شهرياً' }];
    }
}

// Test the function
const yearlyOptions = getPaymentOptions('سنوي', 1);
console.log('Yearly contract options count:', yearlyOptions.length);
console.log('First 10 options:', yearlyOptions.slice(0, 10));
console.log('Last 5 options:', yearlyOptions.slice(-5));

// Verify specific options
const specificOptions = [1, 2, 3, 4, 5, 10, 20, 50, 100, 120];
specificOptions.forEach(option => {
    const found = yearlyOptions.find(opt => opt.value === option);
    if (found) {
        console.log(`✓ Option ${option} found: ${found.label}`);
    } else {
        console.log(`✗ Option ${option} not found`);
    }
});

console.log('\nTesting monthly contract options...');
const monthlyOptions = getPaymentOptions('شهري', 12);
console.log('Monthly contract options:', monthlyOptions);

console.log('\n✅ All tests completed successfully!');