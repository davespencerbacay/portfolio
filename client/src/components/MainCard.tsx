import { Box, Stack, Typography } from '@mui/material'
import type { BoxProps as MuiBoxProps } from '@mui/material/Box'
import type { Theme } from '@mui/material/styles'
import type { SxProps } from '@mui/material'

import React from 'react'

interface MainCardProps extends Omit<MuiBoxProps, 'title'> {
  background?: string
  title?: {
    text: string
    icon?: React.ReactNode
  }
  caption?: string
}

const MainCard: React.FC<MainCardProps> = ({ children, title, background, caption, sx, ...rest }) => {
  const baseSx = (theme: Theme) => ({
    background: background || theme.palette.background.paper,
    border: '1px solid rgba(255, 255, 255, .08)',
    borderRadius: 2.5,
    p: 3,
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
    width: '100%'
  })

  const userSxArray = Array.isArray(sx) ? sx : sx ? [sx] : []
  const composedSx: SxProps<Theme> = [baseSx, ...userSxArray]
  return (
    <Box
      {...rest}
      sx={composedSx}
    >
      <Box>
        {title && (
          <Stack direction="row" alignItems="center" spacing={2} mb={2}>
            <Box sx={{ fontSize: 24 }} >{title.icon}</Box>

            <Typography variant='h5'>
              {title.text}
            </Typography>
          </Stack>
        )}

        {caption && (
          <Typography variant='caption' color="text.secondary" mb={2} display="block">
            {caption}
          </Typography>
        )}
      </Box>

      {children}
    </Box>
  );
};

export default MainCard