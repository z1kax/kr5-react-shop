import { Link as RouterLink } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

function NotFoundPage() {
  return (
    <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
      <Typography variant="h3" gutterBottom>
        404
      </Typography>
      <Typography variant="h6" paragraph>
        Страница не найдена
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Запрошенная страница не существует или была удалена.
      </Typography>
      <Box sx={{ mt: 3 }}>
        <Button component={RouterLink} to="/" variant="contained">
          Вернуться на главную
        </Button>
      </Box>
    </Container>
  );
}

export default NotFoundPage;