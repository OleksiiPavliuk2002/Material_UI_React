import React from 'react';
import { Box, ImageList, ImageListItem, ImageListItemBar, IconButton, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { itemData } from './data';

export default function Gallery() {
  const theme = useTheme();
  const isLg = useMediaQuery(theme.breakpoints.up('md')); 
  const isMd = useMediaQuery(theme.breakpoints.between('sm', 'md')); 

  const cols = isLg ? 3 : isMd ? 2 : 1;

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 2 }}>
      <Typography variant="h3" align="center" sx={{ mb: 3 }}>Waiting for their owners</Typography>
      <ImageList variant="masonry" cols={cols} gap={16}>
        {itemData.map((item) => (
          <ImageListItem key={item.img}>
            <img
              src={`${process.env.PUBLIC_URL}/images/${item.img}`}
              alt={item.title}
              loading="lazy"
            />
            <ImageListItemBar
              title={item.title}
              position="bottom"
              actionIcon={
                <IconButton sx={{ color: 'common.white' }} aria-label={`info about ${item.title}`}>
                  <FavoriteIcon />
                </IconButton>
              }
              actionPosition="right"
            />
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
}
