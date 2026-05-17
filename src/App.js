import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ChartBuilder from './pages/ChartBuilder';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#1976d2',
        },
        secondary: {
            main: '#dc004e',
        },
    },
});

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<ChartBuilder />} />
                    <Route path="/dashboard" element={<ChartBuilder />} />
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
