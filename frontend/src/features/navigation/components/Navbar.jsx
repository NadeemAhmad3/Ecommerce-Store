import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { Link, useNavigate } from 'react-router-dom';
import { Badge, Box, Chip, Stack, useMediaQuery, useTheme, InputBase, alpha, styled } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { selectUserInfo } from '../../user/UserSlice';
import { selectCartItems } from '../../cart/CartSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { selectWishlistItems } from '../../wishlist/WishlistSlice';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import TuneIcon from '@mui/icons-material/Tune';
import StorefrontIcon from '@mui/icons-material/Storefront';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import SearchIcon from '@mui/icons-material/Search';
import { selectProductIsFilterOpen, toggleFilters } from '../../products/ProductSlice';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: '20px',
  backgroundColor: alpha(theme.palette.common.black, 0.04),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.black, 0.08),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  transition: 'background-color 0.3s ease',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '25ch',
      '&:focus': {
        width: '35ch',
      },
    },
  },
}));

const AnimatedIconButton = styled(IconButton)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'transform 0.2s ease, background-color 0.2s ease',
  '&:hover': {
    transform: 'scale(1.15) translateY(-2px)',
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
    color: theme.palette.primary.dark, // Using red from theme
  },
}));

export const Navbar = ({ isProductList = false }) => {
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const userInfo = useSelector(selectUserInfo);
  const cartItems = useSelector(selectCartItems);
  const loggedInUser = useSelector(selectLoggedInUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const wishlistItems = useSelector(selectWishlistItems);
  const isProductFilterOpen = useSelector(selectProductIsFilterOpen);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleToggleFilters = () => {
    dispatch(toggleFilters());
  };

  const settings = [
    { name: "Home", to: "/" },
    { name: 'Profile', to: loggedInUser?.isAdmin ? "/admin/profile" : "/profile" },
    { name: loggedInUser?.isAdmin ? 'Orders' : 'My orders', to: loggedInUser?.isAdmin ? "/admin/orders" : "/orders" },
    { name: 'Logout', to: "/logout" },
  ];

  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        backgroundColor: "rgba(255, 255, 255, 0.85)", 
        backdropFilter: "blur(12px)", 
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)", 
        borderBottom: '1px solid rgba(0,0,0,0.05)', 
        color: "text.primary", 
        zIndex: theme.zIndex.drawer + 1 
      }}
    >
      <Toolbar sx={{ height: "5rem", display: "flex", justifyContent: "space-between", px: { xs: 2, md: 5 } }}>
        
        {/* Left Section: Logo */}
        <Stack direction="row" alignItems="center" component={Link} to="/" sx={{ textDecoration: 'none', color: 'inherit', display: 'flex', gap: 1, '&:hover .logo-icon': { transform: 'rotate(-10deg) scale(1.1)' } }}>
          <StorefrontIcon className="logo-icon" sx={{ fontSize: '2.4rem', color: theme.palette.primary.dark, transition: 'transform 0.3s ease' }} />
          <Typography variant="h5" noWrap sx={{ fontWeight: 800, letterSpacing: '.05rem', color: 'text.primary', display: { xs: 'none', sm: 'block' } }}>
            Sasta <Box component="span" sx={{ color: theme.palette.primary.dark }}>Bazar</Box>
          </Typography>
        </Stack>

        {/* Center Section: Search Bar (Hidden on very small screens) */}
        {!isMobile && (
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search Sasta Bazar..."
              inputProps={{ 'aria-label': 'search' }}
            />
          </Search>
        )}

        {/* Right Section: Actions */}
        <Stack flexDirection="row" alignItems="center" spacing={{ xs: 1, sm: 2 }}>
          
          {/* Admin Badge */}
          {loggedInUser?.isAdmin && (
            <Chip 
              label="Admin Panel" 
              sx={{ fontWeight: 'bold', backgroundColor: theme.palette.primary.dark, color: 'white', '&:hover': { backgroundColor: theme.palette.primary.customBlack } }} 
            />
          )}

          {/* Wishlist */}
          {!loggedInUser?.isAdmin && (
             <Tooltip title="Wishlist">
               <AnimatedIconButton onClick={() => navigate("/wishlist")} color="inherit">
                 <Badge 
                    badgeContent={wishlistItems?.length || 0} 
                    invisible={!wishlistItems?.length}
                    color="error"
                 >
                   <FavoriteBorderIcon sx={{ fontSize: '1.8rem', verticalAlign: 'bottom', transform: 'translateY(7px)' }} />
                 </Badge>
               </AnimatedIconButton>
             </Tooltip>
          )}

          {/* Cart */}
          {(!loggedInUser?.isAdmin || cartItems?.length > 0) && (
            <Tooltip title="Cart">
              <AnimatedIconButton onClick={() => navigate("/cart")} color="inherit">
                <Badge 
                  badgeContent={cartItems?.length || 0} 
                  invisible={!cartItems?.length}
                  color="error"
                >
                  <LocalMallOutlinedIcon sx={{ fontSize: '1.8rem', verticalAlign: 'middle' }} />
                </Badge>
              </AnimatedIconButton>
            </Tooltip>
          )}

          {/* Filters (Mobile/Product List) */}
          {isProductList && isMobile && (
            <Tooltip title="Toggle Filters">
              <AnimatedIconButton onClick={handleToggleFilters} color={isProductFilterOpen ? "primary" : "inherit"}>
                <TuneIcon sx={{ fontSize: '1.8rem' }} />
              </AnimatedIconButton>
            </Tooltip>
          )}

          {/* User Menu */}
          <Tooltip title="Account settings">
            <IconButton 
              onClick={handleOpenUserMenu} 
              sx={{ 
                p: 0, ml: 1,
                transition: 'transform 0.2s ease', 
                border: `2px solid transparent`, 
                '&:hover': { transform: 'scale(1.05)', border: `2px solid ${theme.palette.primary.dark}` } 
              }}
            >
              <Avatar alt={userInfo?.name || "User"} src={userInfo?.avatar} sx={{ width: 40, height: 40, bgcolor: theme.palette.primary.main }}>
                <PersonOutlineOutlinedIcon />
              </Avatar>
            </IconButton>
          </Tooltip>

          <Menu
            sx={{ mt: '45px' }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            keepMounted
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
            PaperProps={{
              elevation: 0,
              sx: {
                overflow: 'visible',
                filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.1))',
                mt: 1.5,
                '& .MuiAvatar-root': { width: 32, height: 32, ml: -0.5, mr: 1 },
                '&:before': { content: '""', display: 'block', position: 'absolute', top: 0, right: 14, width: 10, height: 10, bgcolor: 'background.paper', transform: 'translateY(-50%) rotate(45deg)', zIndex: 0 },
              },
            }}
          >
            {loggedInUser?.isAdmin && (
              <MenuItem onClick={handleCloseUserMenu} component={Link} to="/admin/add-product">
                <Typography textAlign="center" fontWeight="500">Add new Product</Typography>
              </MenuItem>
            )}
            {settings.map((setting) => (
              <MenuItem key={setting.name} onClick={handleCloseUserMenu} component={Link} to={setting.to}>
                <Typography textAlign="center" color="text.primary">{setting.name}</Typography>
              </MenuItem>
            ))}
          </Menu>

        </Stack>
      </Toolbar>
    </AppBar>
  );
};