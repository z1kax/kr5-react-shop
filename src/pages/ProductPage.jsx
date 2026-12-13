import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import { getProductById } from '../api/productsApi';
import { resolveAssetUrl } from '../utils/assetUrl';

function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loadedId, setLoadedId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const id = Number(productId);
    getProductById(id, controller.signal)
      .then((data) => {
        setProduct(data);
        setError(null);
        setLoadedId(id);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoadedId(id);
        }
      });
    return () => controller.abort();
  }, [productId]);

  const isLoading = loadedId !== Number(productId);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {isLoading ? (
        <Box>
          <Skeleton variant="text" width="60%" height={40} />
          <Skeleton variant="rectangular" height={400} sx={{ my: 3, borderRadius: 2 }} />
          <Skeleton variant="text" width="100%" />
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="40%" sx={{ mt: 2 }} />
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
              src={resolveAssetUrl(product.image)}
              alt={product.title}
              sx={{ width: '100%', borderRadius: 2, mb: 3 }}
            />
          )}
          <Typography variant="body1" sx={{ mb: 2 }}>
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