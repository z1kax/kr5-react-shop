import { Link as RouterLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { countCartItems } from '../utils/cartUtils';

function Header() {
  const { cartItems } = useCart();
  const { mode, toggleTheme } = useTheme();
  const totalCount = countCartItems(cartItems);

  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" component="div" sx={{ mr: 4 }}>
          KeyStore
        </Typography>
        <Box component="nav" sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
          <Button component={RouterLink} to="/" color="inherit">
            Главная
          </Button>
          <Button component={RouterLink} to="/catalog" color="inherit">
            Каталог
          </Button>
          <Button component={RouterLink} to="/order" color="inherit">
            Заявка
          </Button>
        </Box>
        <IconButton color="inherit" onClick={toggleTheme} aria-label="Переключить тему">
          {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
        <Button
          component={RouterLink}
          to="/cart"
          color="inherit"
          startIcon={
            <Badge badgeContent={totalCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;