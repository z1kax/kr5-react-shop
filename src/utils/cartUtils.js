export function countCartItems(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateCartTotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
}