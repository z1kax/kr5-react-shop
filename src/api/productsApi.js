export async function requestJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

export function getProducts(signal) {
  return requestJson('/products.json', signal);
}

export function getProductById(id, signal) {
  return requestJson('/products.json', signal).then((products) => {
    const product = products.find((item) => item.id === id);
    if (!product) {
      throw new Error('Товар не найден');
    }
    return product;
  });
}