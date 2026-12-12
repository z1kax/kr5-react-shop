import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function CartPage() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Корзина
      </Typography>
      <Typography variant="body1">
        Корзина пока пустая. Добавьте товары из каталога.
      </Typography>
    </Container>
  );
}

export default CartPage;