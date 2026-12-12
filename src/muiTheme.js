import { createTheme } from '@mui/material/styles';

const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#7D29F2'
    },
    secondary: {
      main: '#1f2937'
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff'
    }
  },
  shape: {
    borderRadius: 12
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif'
  }
});

export default muiTheme;