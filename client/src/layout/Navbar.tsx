import { Button, Container, Grid, Stack, Typography } from '@mui/material';
import { navItems } from './nav-items';
import { useNavigate } from 'react-router-dom';
import { CgChevronLeft } from 'react-icons/cg';

const Navbar: React.FC = () => {
  const navigate = useNavigate()

  const handleClick = (link: string) => {
    navigate(link)
  }

  return (
    <Container sx={{ p: 2, mb: 2 }}>
      <Grid container spacing={2} alignItems="center" columns={12}>
        <Grid size={3}>
          <Button
            variant='contained'
            size='large'
            onClick={() => navigate(-1)}
            sx={{
              fontSize: 24,
              borderRadius: 50,
              width: 44,
              height: 44,
            }}
          >
            <CgChevronLeft />
          </Button>
        </Grid>

        <Grid size={9}>
          <Stack direction="row" justifyContent="flex-end" spacing={5}>
            {navItems.map((nav) => (
              <Typography
                key={nav.link}
                variant="subtitle1"
                onClick={() => handleClick(`${nav.link}`)}
                sx={{
                  cursor: 'pointer',
                  '&:hover': {
                    transition: 'all .3s',
                    textDecoration: 'underline',
                    opacity: 0.5
                  }
                }}
              >
                {nav.title}
              </Typography>
            ))}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  )
}

export default Navbar
