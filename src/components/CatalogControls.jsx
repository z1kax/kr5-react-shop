import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid';

function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Поиск товара"
          placeholder="Введите название товара"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <FormControl fullWidth>
          <InputLabel id="category-label">Категория</InputLabel>
          <Select
            labelId="category-label"
            label="Категория"
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <MenuItem value="all">Все категории</MenuItem>
            <MenuItem value="mechanical">Механические</MenuItem>
            <MenuItem value="membrane">Мембранные</MenuItem>
            <MenuItem value="wireless">Беспроводные</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} md={4}>
        <FormControl fullWidth>
          <InputLabel id="sort-label">Сортировка</InputLabel>
          <Select
            labelId="sort-label"
            label="Сортировка"
            value={sortType}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <MenuItem value="default">По умолчанию</MenuItem>
            <MenuItem value="price-asc">Сначала дешевле</MenuItem>
            <MenuItem value="price-desc">Сначала дороже</MenuItem>
            <MenuItem value="title-asc">По названию А-Я</MenuItem>
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  );
}

export default CatalogControls;