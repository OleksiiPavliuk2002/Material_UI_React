import React from 'react';
import { Box, Grid, Typography, Link, IconButton, Divider } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

const Section = ({ title, children }) => (
  <Box>
    <Typography variant="h6" gutterBottom sx={{ textTransform: 'uppercase' }}>
      {title}
    </Typography>
    {children}
  </Box>
);

export default function Footer() {
  return (
    <Box sx={{ backgroundColor: 'grey.900', color: 'grey.100', mt: 6 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, py: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6} lg={6}>
            <Section title="About us">
              <Typography variant="body1" sx={{ mb: 2 }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </Typography>
              <Box>
                <IconButton color="primary"><FacebookIcon /></IconButton>
                <IconButton color="primary"><TwitterIcon /></IconButton>
                <IconButton color="primary"><InstagramIcon /></IconButton>
              </Box>
            </Section>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={3}>
            <Section title="Information">
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Link underline="hover" color="inherit">Lorem ipsum</Link>
                <Link underline="hover" color="inherit">Privacy & Policy</Link>
                <Link underline="hover" color="inherit">Terms & Conditions</Link>
              </Box>
            </Section>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={3}>
            <Section title="My Account">
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Link underline="hover" color="inherit">Initiatives and projects</Link>
                <Link underline="hover" color="inherit">Favorite animals</Link>
                <Link underline="hover" color="inherit">My Account</Link>
              </Box>
            </Section>
          </Grid>
        </Grid>
        <Divider sx={{ mt: 3, opacity: 0.1, borderColor: 'grey.100' }} />
      </Box>
    </Box>
  );
}
