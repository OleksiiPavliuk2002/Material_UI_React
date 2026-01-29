import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import FavoriteBorderIcon from '@mui/icons-material/Favorite';
import PersonIcon from '@mui/icons-material/Person';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const DesktopMenu = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  return (
    <>
      <Button color="inherit">Home</Button>
      <Button color="inherit">Volonteer</Button>
      <Button
        color="inherit"
        endIcon={<ExpandMoreIcon />}
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        Stories
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
        <MenuItem onClick={() => setAnchorEl(null)}>Blog</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>News</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>Successes</MenuItem>
      </Menu>
      <Button color="inherit">Login</Button>
    </>
  );
};

const MobileDrawer = ({ open, onClose }) => {
  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Box sx={{ width: 300, p: 2 }} role="presentation" onClick={onClose}>
        <List>
          <ListItem button>
            <ListItemText primary="Home" />
          </ListItem>
          <ListItem button>
            <ListItemText primary="Volonteer" />
          </ListItem>
          <Accordion disableGutters sx={{ boxShadow: 'none', background: 'transparent' }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Stories</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List disablePadding>
                <ListItem button>
                  <ListItemText primary="Blog" />
                </ListItem>
                <ListItem button>
                  <ListItemText primary="News" />
                </ListItem>
                <ListItem button>
                  <ListItemText primary="Successes" />
                </ListItem>
              </List>
            </AccordionDetails>
          </Accordion>
          <ListItem button>
            <ListItemText primary="Login" />
          </ListItem>
          <Divider sx={{ my: 1 }} />
          <ListItem>
            <ListItemText primary="Contact Us" />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default function Header() {
  const theme = useTheme();
  const isDesktopMenu = useMediaQuery(theme.breakpoints.up('md'));
  const isLg = useMediaQuery(theme.breakpoints.up('lg'));
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ minHeight: isLg ? 88 : isDesktopMenu ? 72 : 64 }}>
        {!isDesktopMenu && (
          <IconButton color="inherit" onClick={() => setDrawerOpen(true)} sx={{ mr: 1 }}>
            <MenuIcon />
          </IconButton>
        )}
        <Typography variant="h5" sx={{ flexGrow: 1, textAlign: !isDesktopMenu ? 'center' : 'left', fontFamily: 'Satisfy, cursive', color: 'primary.main' }}>
          Cats & friends
        </Typography>
        {isDesktopMenu && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: isLg ? 4 : 2, ml: 4 }}>
            <DesktopMenu />
          </Box>
        )}
        {isDesktopMenu && (
          <Box sx={{ display: 'flex', alignItems: 'center', ml: 'auto', gap: isLg ? 4 : 2 }}>
            <IconButton color="primary">
              <FavoriteBorderIcon />
            </IconButton>
            <Divider orientation="vertical" flexItem sx={{ borderColor: 'divider' }} />
            <IconButton color="inherit">
              <PersonIcon />
            </IconButton>
            <Divider orientation="vertical" flexItem sx={{ borderColor: 'divider' }} />
            <IconButton color="inherit">
              <NotificationsIcon />
            </IconButton>
          </Box>
        )}
        <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      </Toolbar>
    </AppBar>
  );
}
