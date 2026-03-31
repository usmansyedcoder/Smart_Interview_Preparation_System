import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import ChatInterface from './components/Interview/ChatInterface';
import ResumeAnalyzer from './components/Resume/ResumeAnalyzer';
import Dashboard from './components/Dashboard/Dashboard';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#9c27b0',
    },
  },
  shape: {
    borderRadius: 12,
  },
});

function App() {
  const [selectedDomain, setSelectedDomain] = React.useState('general');
  
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', color: '#1976d2', borderBottom: 1, borderColor: 'divider' }}>
            <Toolbar sx={{ justifyContent: 'center' }}>
              <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1976d2' }}>
                  AI Interview Preparation
                </Typography>
                <Button color="inherit" component={Link} to="/">Dashboard</Button>
                <Button color="inherit" component={Link} to="/interview">Interview</Button>
                <Button color="inherit" component={Link} to="/resume">Resume</Button>
              </Box>
            </Toolbar>
          </AppBar>
          
          <Box sx={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/interview" element={<ChatInterface userId="user123" domain={selectedDomain} />} />
              <Route path="/resume" element={<ResumeAnalyzer />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;