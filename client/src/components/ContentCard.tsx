import { Box, Button, Typography } from '@mui/material'
import { EyeOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

import React from 'react'
import MainCard from './MainCard'

const ContentCard: React.FC<{
  thumbnail: string,
  title: string,
  description: string,
  link: string
}> = ({ thumbnail, title, description, link }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(link)
  }

  return (
    <MainCard>
      <Box onClick={handleClick}>
        <Box
          component="img"
          src={thumbnail}
          alt={title}
          sx={{
            width: "100%",
            aspectRatio: '16/9',
            objectPosition: 'middle',
            objectFit: 'cover',
            borderRadius: 2,
          }}
        />

        <Box marginBlock={2}>
          <Typography variant="h6" component="h3" gutterBottom>
            {title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {description}
          </Typography>
        </Box>

        <Box marginBlock={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleClick}
            startIcon={<EyeOutlined />}
            size='small'
          >
            View Project
          </Button>
        </Box>
      </Box>
    </MainCard>
  )
}

export default ContentCard