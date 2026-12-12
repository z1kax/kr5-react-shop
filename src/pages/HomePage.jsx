import { Link as RouterLink } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

function HomePage() {
  return (
    <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
      <Typography variant="h3" gutterBottom>
        KeyStore
      </Typography>
      <Typography variant="h6" color="text.secondary" paragraph>
        Учебный интернет-магазин клавиатур на React.
      </Typography>
      <Box sx={{ mt: 3 }}>
        <Button component={RouterLink} to="/catalog" variant="contained" size="large">
          Перейти в каталог
        </Button>
      </Box>
    </Container>
  );
}

export default HomePage;