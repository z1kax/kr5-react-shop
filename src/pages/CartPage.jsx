import { Link as RouterLink } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useCart } from '../context/CartContext';
import { calculateCartTotal, countCartItems } from '../utils/cartUtils';
import { resolveAssetUrl } from '../utils/assetUrl';

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const totalItems = countCartItems(cartItems);
  const totalPrice = calculateCartTotal(cartItems);

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Корзина
        </Typography>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="body1" paragraph>
            Корзина пока пустая. Добавьте товары из каталога.
          </Typography>
          <Button component={RouterLink} to="/catalog" variant="contained">
            Перейти в каталог
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Корзина</Typography>
        <Button color="error" onClick={clearCart}>
          Очистить
        </Button>
      </Box>
      <Paper sx={{ p: 2 }}>
        {cartItems.map((item, index) => (
          <Box key={item.id}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, py: 2 }}>
              {item.image && (
                <Box
                  component="img"
                  src={resolveAssetUrl(item.image)}
                  alt={item.title}
                  sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1 }}
                />
              )}
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle1">{item.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.price.toLocaleString('ru-RU')} руб.
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                  size="small"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  aria-label="Уменьшить количество"
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography sx={{ minWidth: 24, textAlign: 'center' }}>
                  {item.quantity}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label="Увеличить количество"
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>
              <Typography sx={{ minWidth: 100, textAlign: 'right', fontWeight: 700 }}>
                {(item.price * item.quantity).toLocaleString('ru-RU')} руб.
              </Typography>
              <IconButton
                color="error"
                onClick={() => removeFromCart(item.id)}
                aria-label="Удалить из корзины"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
            {index < cartItems.length - 1 && <Divider />}
          </Box>
        ))}
      </Paper>
      <Paper sx={{ p: 3, mt: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="body1">Позиций: {totalItems}</Typography>
          <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
            Итого: {totalPrice.toLocaleString('ru-RU')} руб.
          </Typography>
        </Box>
        <Button
          component={RouterLink}
          to="/order"
          variant="contained"
          size="large"
          fullWidth
        >
          Оформить заявку
        </Button>
      </Paper>
    </Container>
  );
}

export default CartPage;