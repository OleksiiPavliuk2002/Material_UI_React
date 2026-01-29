import React from 'react';
import { BottomNavigation, BottomNavigationAction, Paper, useMediaQuery } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonIcon from '@mui/icons-material/Person';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { useTheme } from '@mui/material/styles';

export default function BottomActions() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const [value, setValue] = React.useState(0);

  if (isDesktop) return null;

  return (
    <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
      <BottomNavigation showLabels value={value} onChange={(e, v) => setValue(v)} sx={{ bgcolor: 'grey.900', '& .Mui-selected': { color: 'primary.main' }, '& .MuiBottomNavigationAction-root': { color: 'grey.400' } }}>
        <BottomNavigationAction icon={<FavoriteIcon />} />
        <BottomNavigationAction icon={<PersonIcon />} />
        <BottomNavigationAction icon={<NotificationsIcon />} />
      </BottomNavigation>
    </Paper>
  );
}
