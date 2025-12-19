import { Box, Button, Grid, Typography } from '@mui/material'

import React from 'react'
import MainCard from '../../components/MainCard'
import { AimOutlined } from '@ant-design/icons'

const AboutMe: React.FC = () => {
  return (
    <MainCard>
      <Grid container spacing={2} columns={12}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Box sx={{ display: 'flex' }}>
            <Box
              component='img'
              src='https://media.licdn.com/dms/image/v2/C5603AQFEbnDcRlofuQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1629116246698?e=1767830400&v=beta&t=hVBSmQZIfjI5Acg-L0iOhmhmUljCgQCO80HykQOKo7E'
              alt='Profile Picture'
              sx={{
                width: { xs: '20%', md: '100%' },
                marginInline: 'auto',
                borderRadius: 3,
                aspectRatio: '1/1',
                objectFit: 'cover',

              }}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 9 }}>
          <Box>
            <Typography variant='h5'>
              Dave Spencer Bacay
            </Typography>

            <Typography variant='body2' color='primary'>
              I am a Software Engineer.
            </Typography>

            <Button
              variant='contained'
              size='large'
              color='primary'
              fullWidth
              startIcon={<AimOutlined />}
              sx={{
                mt: 2
              }}
            >
              Hire Me
            </Button>
          </Box>
        </Grid>
      </Grid>
    </MainCard >
  )
}

export default AboutMe