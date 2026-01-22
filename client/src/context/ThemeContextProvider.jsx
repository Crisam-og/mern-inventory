import { createContext, useEffect, useState } from 'react';
import { createTheme, ThemeProvider as MUIThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

export const ThemeContext = createContext();

/* eslint-disable react/prop-types */
const ThemeContextProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Crear un tema dinámico para Material-UI
  const muiTheme = createTheme({
    palette: {
      mode: theme === 'dark' ? 'dark' : 'light',
      primary: {
        main: theme === 'dark' ? '#90caf9' : '#1976d2',
      },
      background: {
        default: theme === 'dark' ? '#121212' : '#ffffff',
        paper: theme === 'dark' ? '#1d1d1d' : '#ffffff',
      },
    },
  });
  const getMuiTheme = () =>
    createTheme({
      typography: {
        fontFamily: "system-ui",
      },
      palette: {
        mode: theme === "dark" ? "dark" : "light", // Cambia el modo según el contexto
        background: {
          paper: theme === "dark" ? "#0f172a" : "#ffffff",
          default: theme === "dark" ? "#0f172a" : "#f0f0f0",
        },
      },
    });
    const options = {
      filterType: "checkbox",
      responsive: true,
      selectableRows: "none", // Desactiva selección de filas
      rowsPerPage: 5,
      filter: false,
      print: false,
      rowsPerPageOptions: [5, 10, 15],
      downloadOptions: {
        filename: "users.csv",
        separator: ",",
      },
      textLabels: {
        body: {
          noMatch: "No se encontraron registros",
          toolTip: "Ordenar",
          columnHeaderTooltip: (column) => `Ordenar por ${column.label}`,
        },
        pagination: {
          next: "Siguiente Página",
          previous: "Página Anterior",
          rowsPerPage: "Filas por página:",
          displayRows: "de",
        },
        toolbar: {
          search: "Buscar",
          downloadCsv: "Descargar CSV",
          print: "Imprimir",
          viewColumns: "Ver Columnas",
          filterTable: "Filtrar Tabla",
        },
        filter: {
          all: "Todos",
          title: "FILTROS",
          reset: "REINICIAR",
        },
        viewColumns: {
          title: "Mostrar Columnas",
          titleAria: "Mostrar/Ocultar Columnas",
        },
        selectedRows: {
          text: "fila(s) seleccionada(s)",
          delete: "Eliminar",
          deleteAria: "Eliminar Filas Seleccionadas",
        },
      },
    };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, getMuiTheme, options }}>
      {/* Envolver la app con el ThemeProvider de Material-UI */}
      <MUIThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </MUIThemeProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeContextProvider;
