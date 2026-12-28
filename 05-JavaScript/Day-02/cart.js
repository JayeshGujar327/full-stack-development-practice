const cart = [{ price: 100, quantity: 2 }, { price: 50, quantity: 1 }];
const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
console.log('Total:', total);
if (total !== 250) throw new Error('Unexpected total');
