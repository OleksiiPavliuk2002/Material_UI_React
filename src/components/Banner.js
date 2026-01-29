import React from 'react';
import { Box, Grid, Typography, Button } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function Banner() {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box sx={{ backgroundColor: '#eef4f7', py: { xs: 4, md: 8 } }}>
      <Grid
        container
        spacing={4}
        direction={isXs ? 'column' : 'row'}
        alignItems="center"
        justifyContent="center"
        sx={{ maxWidth: 1200, mx: 'auto', px: 2 }}
      >
        <Grid item xs={12} md={6}>
          <Box component="img"
            src={process.env.PUBLIC_URL + '/images/banner-cat2.png'}
            alt="banner"
            sx={{ width: '100%', height: 'auto' }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" color="text.secondary" gutterBottom>Our motto</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 42, md: 64 }, mb: 2 }}>Help animals</Typography>
          <Typography variant="body1" sx={{ mb: 4, maxWidth: 580 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Typography>
          <Button variant="contained" color="primary"
            sx={{
              width: { xs: '100%', sm: 360 },
              fontSize: 18,
              ':hover': { color: 'secondary.main' },
            }}
          >
            Donate
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
