import { useParams } from 'react-router-dom';
import { products } from '../data/products';

function ProductPage() {
  const { productId } = useParams();
  const product = products.find((item) => String(item.id) === productId);

  if (!product) {
    return (
      <section className="app-main">
        <h2>Товар не найден</h2>
        <p>Товар с таким идентификатором отсутствует в каталоге.</p>
      </section>
    );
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