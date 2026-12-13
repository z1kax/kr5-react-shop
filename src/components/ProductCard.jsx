import { Link as RouterLink } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import { useCart } from '../context/CartContext';
import { resolveAssetUrl } from '../utils/assetUrl';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const formattedPrice = `${product.price.toLocaleString('ru-RU')} руб.`;
  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {product.image && (
        <CardMedia
          component="img"
          loading="lazy"
          decoding="async"
          sx={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
          image={resolveAssetUrl(product.image)}
          alt={product.title}
        />
      )}
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1, flexGrow: 1 }}>
        <Typography variant="h6" component="h3">
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product.description}
        </Typography>
        <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
          {formattedPrice}
        </Typography>
        <Typography variant="body2">Рейтинг: {product.rating}</Typography>
        <Chip
          size="small"
          label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          color={product.isAvailable ? 'success' : 'default'}
          sx={{ alignSelf: 'flex-start' }}
        />
      </CardContent>
      <CardActions>
        <Button
          component={RouterLink}
          to={`/catalog/${product.id}`}
          size="small"
        >
          Подробнее
        </Button>
        <Button
          size="small"
          variant="contained"
          disabled={!product.isAvailable}
          onClick={() => addToCart(product)}
        >
          {product.isAvailable ? 'Добавить' : 'Недоступно'}
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;