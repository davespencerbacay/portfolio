import { Box } from '@mui/material';
import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar';

interface WrapperProps {
  children: React.ReactNode;
  hasNavbar?: boolean;
}

const Wrapper: React.FC<WrapperProps> = ({ children, hasNavbar = true }) => {
  const location = useLocation()

  useEffect(() => {
    const scrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }

    const scrollToHash = (hash: string) => {
      if (!hash) {
        scrollTop()
        return
      }
      const id = hash.replace('#', '')
      let attempts = 0
      const maxAttempts = 10
      const tryScroll = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else if (attempts < maxAttempts) {
          attempts += 1
          setTimeout(tryScroll, 100)
        } else {
          scrollTop()
        }
      }
      tryScroll()
    }

    scrollToHash(location.hash)
  }, [location.pathname, location.hash])

  return (
    <Box sx={{ background: theme => theme.palette.background.default, minHeight: '100dvh', py: 3 }}>
      {hasNavbar && (
        <Navbar />
      )}

      {children}
    </Box>
  )
}

export default Wrapper