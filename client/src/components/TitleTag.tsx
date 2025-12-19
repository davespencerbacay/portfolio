import { Box, Typography } from '@mui/material'
import React from 'react'

type AlignVariant = 'center' | 'left'

interface TitleTagProps {
  title: string
  description?: string
  variant?: AlignVariant
}

const TitleTag: React.FC<TitleTagProps> = ({ title, description, variant = 'left' }) => {
  const align: AlignVariant = variant === 'center' ? 'center' : 'left'

  return (
    <Box marginBottom={2}>
      <Typography variant='h2' gutterBottom textAlign={align}>
        {title}
      </Typography>
      {description && (
        <Typography variant='body1' color='secondary' gutterBottom textAlign={align}>
          {description}
        </Typography>
      )}
    </Box>
  )
}

export default TitleTag