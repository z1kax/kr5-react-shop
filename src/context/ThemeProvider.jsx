import { useCallback, useEffect, useMemo, useState } from 'react';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeContext } from './ThemeContext';

const THEME_STORAGE_KEY = 'kr5-theme';

function getStoredTheme() {
  try {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return storedTheme === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.warn('Не удалось прочитать тему:', error);
    return 'light';
  }
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(getStoredTheme);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (error) {
      console.warn('Не удалось сохранить тему:', error);
    }
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: '#7D29F2' },
          secondary: { main: '#1f2937' }
        },
        shape: { borderRadius: 12 },
        typography: {
          fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif'
        }
      }),
    [mode]
  );

  const toggleTheme = useCallback(() => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo(() => ({ mode, toggleTheme }), [mode, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  );
}