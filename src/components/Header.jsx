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
      <Toolbar sx={{ flexWrap: 'wrap', columnGap: 1, rowGap: 0.5, py: 1 }}>
        <Typography variant="h6" component="div" sx={{ mr: { xs: 'auto', md: 4 } }}>
          KeyStore
        </Typography>
        <Box
          component="nav"
          sx={{
            display: 'flex',
            gap: 0.5,
            order: { xs: 3, md: 1 },
            flexBasis: { xs: '100%', md: 'auto' },
            flexGrow: { md: 1 },
            flexWrap: 'wrap',
            minWidth: 0
          }}
        >
          <Button component={RouterLink} to="/" color="inherit" size="small">
            Главная
          </Button>
          <Button component={RouterLink} to="/catalog" color="inherit" size="small">
            Каталог
          </Button>
          <Button component={RouterLink} to="/order" color="inherit" size="small">
            Заявка
          </Button>
        </Box>
        <IconButton
          color="inherit"
          onClick={toggleTheme}
          aria-label="Переключить тему"
          sx={{ order: { xs: 1, md: 2 } }}
        >
          {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
        <Button
          component={RouterLink}
          to="/cart"
          color="inherit"
          sx={{ order: { xs: 2, md: 3 } }}
          startIcon={
            <Badge badgeContent={totalCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            Корзина
          </Box>
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;