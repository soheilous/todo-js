import { createTheme } from '@mui/material/styles';

// Happy Hues Palette #17
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#001858', // Dark blue - headlines
      contrastText: '#fffffe',
    },
    secondary: {
      main: '#f582ae', // Pink - buttons and highlights
      contrastText: '#001858',
    },
    background: {
      default: '#fef6e4', // Cream background
      paper: '#fffffe',
    },
    text: {
      primary: '#001858', // Dark blue
      secondary: '#172c66', // Paragraph blue
    },
    info: {
      main: '#8bd3dd', // Light blue accent
    },
    success: {
      main: '#8bd3dd',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
      color: '#001858',
    },
    h6: {
      fontWeight: 500,
      color: '#001858',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
        },
        contained: {
          backgroundColor: '#f582ae',
          color: '#001858',
          '&:hover': {
            backgroundColor: '#f36d9e',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          marginBottom: 8,
          backgroundColor: '#f3d2c1',
          '&:hover': {
            backgroundColor: '#fef6e4',
          },
        },
      },
    },
  },
});

export default theme;
