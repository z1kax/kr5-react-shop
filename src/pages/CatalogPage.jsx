import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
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

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box component="main">
        <Typography variant="h4" gutterBottom>
          Каталог
        </Typography>
        <Typography variant="body1" gutterBottom>
          Найдено товаров: {visibleProducts.length}
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Добавлено товаров: {addedCount}
        </Typography>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">Ошибка загрузки: {error}</Alert>
        ) : (
          <>
            <Paper sx={{ p: 2, mb: 3 }}>
              <CatalogControls
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                sortType={sortType}
                onSearchChange={setSearchQuery}
                onCategoryChange={setSelectedCategory}
                onSortChange={setSortType}
              />
            </Paper>
            <ProductList
              products={visibleProducts}
              onAddToCart={handleAddToCart}
            />
          </>
        )}
      </Box>
    </Container>
  );
}

export default CatalogPage;