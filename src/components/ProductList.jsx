import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <Typography variant="body1" sx={{ mt: 2 }}>
        По выбранным условиям товары не найдены.
      </Typography>
    );
  }
  return (
    <Box component="section" aria-labelledby="products-title">
      <Typography id="products-title" variant="h5" gutterBottom>
        Каталог товаров
      </Typography>
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <ProductCard product={product} onAddToCart={onAddToCart} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default ProductList;