import { Box, Typography, Badge } from '@mui/material'
import React from 'react'

type AlignVariant = 'center' | 'left'

interface TitleTagProps {
  title: string
  description?: string
  variant?: AlignVariant
  badge?: string
}

const TitleTag: React.FC<TitleTagProps> = ({ title, description, variant = 'left', badge }) => {
  const align: AlignVariant = variant === 'center' ? 'center' : 'left'

  return (
    <Box marginBottom={2}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: align === 'center' ? 'center' : 'flex-start' }}>
        <Typography variant='h2' gutterBottom textAlign={align}>
          {title}
        </Typography>
        {badge && (
          <Badge
            badgeContent={badge}
            color="error"
            sx={{
              '& .MuiBadge-badge': {
                position: 'relative',
                transform: 'none',
                fontSize: '0.75rem',
                padding: '4px 10px',
                borderRadius: '4px'
              }
            }}
          />
        )}
      </Box>
      {description && (
        <Typography variant='body1' color='secondary' gutterBottom textAlign={align}>
          {description}
        </Typography>
      )}
    </Box>
  )
}

export default TitleTag