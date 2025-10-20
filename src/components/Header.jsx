import * as React from 'react';
import PropTypes from 'prop-types';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Logo from '../assets/Logo-new.webp';
import { Autocomplete, TextField } from '@mui/material';
import { Link } from 'react-router-dom';



const drawerWidth = 240;
const navItems = ['Shop', 'Offers', 'Contact', 'Pages'];

function DrawerAppBar(props) {
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        MUI
      </Typography>
      <Divider />
      <List>
  {navItems.map((item) => {
    let path = "/";
    if (item === "Shop") path = "/shop";
    if (item === "Offers") path = "/offers";
    if (item === "Contact") path = "/contact";
    if (item === "Pages") path = "/pages";

    return (
      <ListItem key={item} disablePadding>
        <ListItemButton
          component={Link}
          to={path}
          sx={{ textAlign: "center" }}
          onClick={() => setMobileOpen(false)} // closes drawer after click
        >
          <ListItemText primary={item} />
        </ListItemButton>
      </ListItem>
    );
  })}
</List>

    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
  <Box sx={{ display: 'flex' }}>
    <CssBaseline />
    <AppBar
      component="nav"
      elevation={0}
      sx={{ backgroundColor: '#fff', color: '#000', boxShadow: 'none' }}
    >
      <Toolbar>
  <IconButton
    color="inherit"
    aria-label="open drawer"
    edge="start"
    onClick={handleDrawerToggle}
    sx={{ mr: 2, display: { sm: 'none' } }}
  >
    <MenuIcon />
  </IconButton>
  <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, gap: 4 }}>
    <img src={Logo} alt="logo" style={{ height: 40 }} />

    <Autocomplete
      disablePortal
      options={[]}
      sx={{ width: 150, mt:1}}
      renderInput={(params) => <TextField {...params} label ='Grocery' InputLabelProps={{
        sx: {color: '#009f7f' } // Change label color here
      }}/>}
    />
  </Box>
  <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
    {navItems.map((item) => {
  // define routes for each button
  let path = "/";
  if (item === "Shop") path = "/shop";
  if (item === "Offers") path = "/offers";
  if (item === "Contact") path = "/contact";
  if (item === "Pages") path = "/pages";

  return (
    <Button
      key={item}
      component={Link}
      to={path}
      sx={{ color: "#000", textTransform: "none" }}
    >
      {item}
    </Button>
  );
})}

    <Button variant="contained" sx={{backgroundColor: '#009f7f' ,ml: 2}}>Join</Button>
    <Button variant="contained" sx={{backgroundColor: '#009f7f' ,ml: 2}}>Become a seller</Button>
  </Box>
</Toolbar>
    </AppBar>
    {/* Drawer for mobile */}
    <Box component="nav">
      <Drawer
        container={container}
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
        }}
      >
        {drawer}
      </Drawer>
    </Box>
    {/* Main content placeholder */}
    <Box component="main" sx={{ p: 3, width: '100%' }}>
      <Toolbar />
      {/* Your page content goes here */}
    </Box>
  </Box>
);
}

DrawerAppBar.propTypes = {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window: PropTypes.func,
};

export default DrawerAppBar;