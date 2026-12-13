import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Alert from '@mui/material/Alert';
import Skeleton from '@mui/material/Skeleton';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getProducts } from '../api/productsApi';
import { getPreparedProducts } from '../utils/productUtils';
import { useCart } from '../context/CartContext';
import { countCartItems } from '../utils/cartUtils';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const { cartItems } = useCart();

  useEffect(() => {
    const controller = new AbortController();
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

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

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
          В корзине позиций: {countCartItems(cartItems)}
        </Typography>
        {isLoading ? (
          <>
            <Skeleton variant="rectangular" height={60} sx={{ mb: 3, borderRadius: 2 }} />
            <Grid container spacing={3}>
              {Array.from({ length: 6 }).map((_, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                  <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3' }} />
                    <CardContent>
                      <Skeleton variant="text" width="80%" />
                      <Skeleton variant="text" width="60%" sx={{ mt: 1 }} />
                      <Skeleton variant="text" width="40%" sx={{ mt: 2 }} />
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </>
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
            <ProductList products={visibleProducts} />
          </>
        )}
      </Box>
    </Container>
  );
}

export default CatalogPage;