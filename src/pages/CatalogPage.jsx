import { useEffect, useState } from 'react';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getProducts } from '../api/productsApi';
import { getPreparedProducts } from '../utils/productUtils';

const ADDED_COUNT_STORAGE_KEY = 'kr5-added-count';

function loadAddedCount() {
  try {
    const rawCount = localStorage.getItem(ADDED_COUNT_STORAGE_KEY);
    const parsedCount = Number(rawCount);
    return Number.isInteger(parsedCount) && parsedCount >= 0 ? parsedCount : 0;
  } catch (error) {
    console.warn('Не удалось прочитать счётчик добавлений:', error);
    return 0;
  }
}

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(loadAddedCount);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);
    getProducts(controller.signal)
      .then((data) => {
        setProducts(data);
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
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(ADDED_COUNT_STORAGE_KEY, String(addedCount));
    } catch (error) {
      console.warn('Не удалось сохранить счётчик добавлений:', error);
    }
  }, [addedCount]);

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleAddToCart(product) {
    console.log(`Товар добавлен: ${product.title}`);
    setAddedCount((prevCount) => prevCount + 1);
  }

  if (isLoading) {
    return (
      <section className="app-main">
        <p>Загрузка товаров...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="app-main">
        <p>Ошибка загрузки: {error}</p>
      </section>
    );
  }

  return (
    <main className="app-main">
      <section className="catalog-page">
        <div className="catalog-page__header">
          <h2>Каталог товаров</h2>
          <p>
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </p>
          <p>
            Добавлено товаров: <strong>{addedCount}</strong>
          </p>
        </div>
        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />
        <ProductList
          products={visibleProducts}
          onAddToCart={handleAddToCart}
        />
      </section>
    </main>
  );
}

export default CatalogPage;