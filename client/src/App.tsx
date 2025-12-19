import React, { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { ToastContainer } from 'react-toastify'

import router from './routes/routes'
import appTheme from './themes/theme'

// fonts
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';


// styles
import './styles/main.css'

const App: React.FC = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });

  }, []);

  return (
    <ThemeProvider theme={appTheme}>
      <ToastContainer />
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default App