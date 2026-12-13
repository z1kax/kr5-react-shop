const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;

export async function requestJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

export function getProducts(signal) {
  return requestJson(PRODUCTS_URL, signal);
}

export function getProductById(id, signal) {
  return requestJson(PRODUCTS_URL, signal).then((products) => {
    const product = products.find((item) => item.id === id);
    if (!product) {
      throw new Error('Товар не найден');
    }
    return product;
  });
}