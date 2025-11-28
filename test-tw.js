const { create } = require('tailwind-rn');
const styles = require('./styles.json');
const tw = create(styles);
const result = tw('bg-white p-4');
console.log('✅ tailwind-rn works!');
console.log('Result type:', typeof result);
console.log('Has style property:', result && typeof result.style === 'object');
