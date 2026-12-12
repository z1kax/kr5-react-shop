import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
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

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">Ошибка: {error}</Alert>
      ) : product ? (
        <Box>
          <Typography variant="h4" gutterBottom>
            {product.title}
          </Typography>
          {product.image && (
            <Box
              component="img"
              src={product.image}
              alt={product.title}
              sx={{ width: '100%', borderRadius: 2, mb: 3 }}
            />
          )}
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          <Typography variant="h5" color="primary" sx={{ fontWeight: 700, mb: 2 }}>
            {product.price.toLocaleString('ru-RU')} руб.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
            <Chip label={`Категория: ${product.category}`} />
            <Chip label={`Рейтинг: ${product.rating}`} />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
          </Box>
        </Box>
      ) : null}
    </Container>
  );
}

export default ProductPage;