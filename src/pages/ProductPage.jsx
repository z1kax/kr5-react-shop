import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';

function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const id = Number(productId);
    setIsLoading(true);
    setError(null);
    getProductById(id, controller.signal)
      .then((data) => {
        setProduct(data);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
    return () => controller.abort();
  }, [productId]);

  if (isLoading) {
    return (
      <section className="app-main">
        <p>Загрузка товара...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="app-main">
        <p>Ошибка: {error}</p>
      </section>
    );
  }

  if (!product) {
    return null;
  }

  const formattedPrice = `${product.price.toLocaleString('ru-RU')} руб.`;

  return (
    <section className="app-main product-page" aria-labelledby="product-title">
      {product.image && (
        <img
          className="product-page__image"
          src={product.image}
          alt={product.title}
        />
      )}
      <div className="product-page__body">
        <h2 id="product-title">{product.title}</h2>
        <p>{product.description}</p>
        <p><strong>Цена:</strong> {formattedPrice}</p>
        <p><strong>Категория:</strong> {product.category}</p>
        <p><strong>Рейтинг:</strong> {product.rating}</p>
        <p><strong>Наличие:</strong> {product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
      </div>
    </section>
  );
}

export default ProductPage;